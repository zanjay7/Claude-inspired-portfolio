from rest_framework import serializers
from .models import Feedback

class FeedbackSerializer(serializers.ModelSerializer):
    website = serializers.CharField(write_only=True, required=False, allow_blank=True)  # honeypot

    class Meta:
        model = Feedback
        fields = ["id", "name", "relation", "role_or_company",
                  "message", "rating", "created_at", "website"]
        read_only_fields = ["id", "created_at"]

    def validate_rating(self, value):
        if not 1 <= value <= 5:
            raise serializers.ValidationError("Rating must be 1 to 5.")
        return value

    def create(self, validated_data):
        validated_data.pop("website", None)
        return super().create(validated_data)