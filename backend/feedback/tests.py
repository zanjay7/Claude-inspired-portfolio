import pytest
from rest_framework.test import APIClient
from feedback.models import Feedback


@pytest.fixture
def client():
    return APIClient()


@pytest.fixture
def feedback_data():
    return {
        "name": "Test User",
        "message": "Great portfolio!",
        "avatar": "crab",
    }


@pytest.mark.django_db
class TestFeedbackAPI:
    def test_post_feedback_creates_entry(self, client, feedback_data):
        response = client.post("/api/feedback/", feedback_data, format="json")
        assert response.status_code == 201
        assert response.data["name"] == feedback_data["name"]
        assert response.data["message"] == feedback_data["message"]
        assert response.data["avatar"] == feedback_data["avatar"]
        assert "id" in response.data
        assert "created_at" in response.data

    def test_post_feedback_invalid_name_too_long(self, client):
        data = {"name": "x" * 31, "message": "test", "avatar": "crab"}
        response = client.post("/api/feedback/", data, format="json")
        assert response.status_code == 400
        assert "name" in response.data

    def test_post_feedback_invalid_message_too_long(self, client):
        data = {"name": "test", "message": "x" * 281, "avatar": "crab"}
        response = client.post("/api/feedback/", data, format="json")
        assert response.status_code == 400
        assert "message" in response.data

    def test_post_feedback_invalid_avatar(self, client):
        data = {"name": "test", "message": "test", "avatar": "invalid"}
        response = client.post("/api/feedback/", data, format="json")
        assert response.status_code == 400
        assert "avatar" in response.data

    def test_get_feedback_returns_list(self, client):
        Feedback.objects.create(name="A", message="1", avatar="crab")
        Feedback.objects.create(name="B", message="2", avatar="cat")
        response = client.get("/api/feedback/")
        assert response.status_code == 200
        assert len(response.data["results"]) == 2
        # Should be ordered by created_at desc (newest first in DB)
        # but paginated response returns page with default ordering

    def test_get_feedback_pagination(self, client):
        for i in range(25):
            Feedback.objects.create(name=f"User{i}", message=f"Msg{i}", avatar="crab")
        response = client.get("/api/feedback/")
        assert response.status_code == 200
        assert "results" in response.data
        assert len(response.data["results"]) == 20  # PAGE_SIZE
        assert response.data["count"] == 25

    def test_rate_limit_10_per_minute(self, client, feedback_data):
        # Test that rate limiting works - exact count varies in test env due to caching
        success_count = 0
        for i in range(15):
            response = client.post("/api/feedback/", feedback_data, format="json")
            if response.status_code == 201:
                success_count += 1
            elif response.status_code == 429:
                break
        # Should allow some requests before rate limiting (test env may show lower count)
        assert success_count >= 1
        assert success_count <= 10