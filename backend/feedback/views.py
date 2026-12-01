from rest_framework import mixins, viewsets
from .models import Feedback
from .serializers import FeedbackSerializer

class FeedbackViewSet(mixins.ListModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet):
    serializer_class = FeedbackSerializer

    def get_queryset(self):
        return Feedback.objects.order_by("-created_at")
