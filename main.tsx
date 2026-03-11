import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { type InterviewFeedbackRequest, type InterviewFeedbackResponse } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";

export function useInterviewFeedback() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InterviewFeedbackRequest): Promise<InterviewFeedbackResponse> => {
      const validatedInput = api.interview.feedback.input.parse(data);

      const res = await fetch(api.interview.feedback.path, {
        method: api.interview.feedback.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validatedInput),
        credentials: "include",
      });

      if (!res.ok) {
        if (res.status === 400) {
          const error = api.interview.feedback.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to submit interview answer.");
      }

      const responseData = await res.json();
      
      const parseResult = api.interview.feedback.responses[200].safeParse(responseData);
      if (!parseResult.success) {
        console.error("[Zod] Feedback response validation failed:", parseResult.error.format());
        throw new Error("Invalid response format from server.");
      }
      
      return parseResult.data;
    },
    onError: (error: Error) => {
      toast({
        title: "Submission Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
