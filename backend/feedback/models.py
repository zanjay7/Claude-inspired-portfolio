from django.db import models

class Feedback(models.Model):
    RELATION = [
        ("friend", "Friend"),
        ("colleague", "Colleague"),
        ("mentor", "Mentor"),
        ("other", "Other"),
    ]
    name = models.CharField(max_length=80)
    relation = models.CharField(max_length=20, choices=RELATION)
    role_or_company = models.CharField(max_length=100, blank=True)
    message = models.TextField(max_length=600)
    rating = models.PositiveSmallIntegerField(default=5)
    is_approved = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.name} ({self.relation})"