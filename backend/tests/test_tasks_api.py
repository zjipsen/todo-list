def test_list_is_empty_initially(client):
    response = client.get("/api/tasks")
    assert response.status_code == 200
    assert response.get_json() == []


def test_create_task(client):
    response = client.post("/api/tasks", json={"title": "buy milk"})
    assert response.status_code == 201

    body = response.get_json()
    assert body["title"] == "buy milk"
    assert body["done"] is False
    assert "id" in body
    assert "created_at" in body

    listed = client.get("/api/tasks").get_json()
    assert [task["title"] for task in listed] == ["buy milk"]


def test_create_rejects_blank_title(client):
    assert client.post("/api/tasks", json={"title": "   "}).status_code == 400
    assert client.post("/api/tasks", json={}).status_code == 400
    assert client.get("/api/tasks").get_json() == []


def test_toggle_done(client):
    task_id = client.post("/api/tasks", json={"title": "walk dog"}).get_json()["id"]

    response = client.patch(f"/api/tasks/{task_id}", json={"done": True})
    assert response.status_code == 200
    assert response.get_json()["done"] is True

    assert client.get("/api/tasks").get_json()[0]["done"] is True


def test_update_title(client):
    task_id = client.post("/api/tasks", json={"title": "old"}).get_json()["id"]

    response = client.patch(f"/api/tasks/{task_id}", json={"title": "new"})
    assert response.status_code == 200
    assert response.get_json()["title"] == "new"


def test_update_rejects_blank_title(client):
    task_id = client.post("/api/tasks", json={"title": "keep me"}).get_json()["id"]
    assert client.patch(f"/api/tasks/{task_id}", json={"title": ""}).status_code == 400


def test_patch_missing_task_is_404(client):
    assert client.patch("/api/tasks/999", json={"done": True}).status_code == 404


def test_delete_task(client):
    task_id = client.post("/api/tasks", json={"title": "temp"}).get_json()["id"]

    response = client.delete(f"/api/tasks/{task_id}")
    assert response.status_code == 204
    assert response.data == b""

    assert client.get("/api/tasks").get_json() == []


def test_delete_missing_task_is_404(client):
    assert client.delete("/api/tasks/999").status_code == 404
