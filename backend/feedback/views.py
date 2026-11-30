from rest_framework import generics, status
from rest_framework.response import Response
from .models import Feedback
from .serializers import FeedbackSerializer

class FeedbackListCreate(generics.ListCreateAPIView):
    serializer_class = FeedbackSerializer

    def get_queryset(self):
        return Feedback.objects.filter(is_approved=True)

    def create(self, request, *args, **kwargs):
        # bots fill the hidden field; pretend success and save nothing
        if request.data.get("website"):
            return Response({"detail": "Thanks!"}, status=status.HTTP_201_CREATED)
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        serializer.save()  # is_approved defaults to False
        return Response(
            {"detail": "Thanks! Your feedback will appear after approval."},
            status=status.HTTP_201_CREATED,
        )