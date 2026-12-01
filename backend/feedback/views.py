from rest_framework import mixins, viewsets
from rest_framework.throttling import AnonRateThrottle
from .models import Feedback
from .serializers import FeedbackSerializer

class FeedbackViewSet(mixins.ListModelMixin, mixins.CreateModelMixin, viewsets.GenericViewSet):
    serializer_class = FeedbackSerializer
    throttle_classes = [AnonRateThrottle]
    pagination_class = None

    def get_queryset(self):
        return Feedback.objects.order_by("-created_at")[:100]