from fastapi.testclient import TestClient
from starlette.status import HTTP_200_OK


class TestHealthCheck:
    def test_health_check(self, client: TestClient) -> None:
        response = client.get("/health")
        assert response.status_code == HTTP_200_OK
        assert response.json() == {"status": "ok"}
