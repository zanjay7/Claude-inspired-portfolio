from django.urls import path, include

urlpatterns = [
    # ...your existing routes...
    path("api/", include("feedback.urls")),
]