import os

from flask import Flask, jsonify, request
from flask_cors import CORS

from models import Task, db


def create_app(database_uri: str | None = None):
    app = Flask(__name__)
    app.config["SQLALCHEMY_DATABASE_URI"] = database_uri or os.environ.get(
        "DATABASE_URL", "sqlite:///app.db"
    )

    db.init_app(app)
    # The Vite dev server proxies /api, so CORS is only needed if the frontend
    # ever calls the backend directly from another origin.
    CORS(app)

    with app.app_context():
        db.create_all()

    @app.get("/api/tasks")
    def list_tasks():
        tasks = Task.query.order_by(Task.created_at).all()
        return jsonify([task.to_dict() for task in tasks])

    @app.post("/api/tasks")
    def create_task():
        payload = request.get_json(silent=True) or {}
        title = (payload.get("title") or "").strip()
        if not title:
            return jsonify({"error": "title is required"}), 400

        task = Task(title=title)
        db.session.add(task)
        db.session.commit()
        return jsonify(task.to_dict()), 201

    @app.patch("/api/tasks/<int:task_id>")
    def update_task(task_id):
        task = db.session.get(Task, task_id)
        if task is None:
            return jsonify({"error": "not found"}), 404

        payload = request.get_json(silent=True) or {}
        if "done" in payload:
            task.done = bool(payload["done"])
        if "title" in payload:
            title = (payload["title"] or "").strip()
            if not title:
                return jsonify({"error": "title cannot be empty"}), 400
            task.title = title

        db.session.commit()
        return jsonify(task.to_dict())

    @app.delete("/api/tasks/<int:task_id>")
    def delete_task(task_id):
        task = db.session.get(Task, task_id)
        if task is None:
            return jsonify({"error": "not found"}), 404

        db.session.delete(task)
        db.session.commit()
        return "", 204

    return app


if __name__ == "__main__":
    create_app().run(port=8000, debug=True)
