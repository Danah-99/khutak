import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type AnalyzeRequest, type AnalyzeResponse } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useAnalyzeCV() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: AnalyzeRequest): Promise<AnalyzeResponse> => {
      // Input validation before sending
      const validatedInput = api.analysis.analyze.input.parse(data);

      const res = await fetch(api.analysis.analyze.path, {
        method: api.analysis.analyze.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validatedInput),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.analysis.analyze.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to analyze CV. Please try again.");
      }

      const responseData = await res.json();
      
      // Parse with logging to prevent silent JSON->Zod errors
      const parseResult = api.analysis.analyze.responses[200].safeParse(responseData);
      if (!parseResult.success) {
        console.error("[Zod] Analyze response validation failed:", parseResult.error.format());
        throw new Error("Invalid response format from server.");
      }
      
      return parseResult.data;
    },
    onError: (error: Error) => {
      toast({
        title: "Analysis Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
