
from flask import Flask, request, jsonify

app = Flask(__name__)


@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Flask backend is running successfully!"
    })


@app.route("/submit", methods=["POST"])
def submit_form():
    data = request.get_json(silent=True) or {}

    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    if not name or not email or not message:
        return jsonify({
            "success": False,
            "message": "Please provide name, email, and message."
        }), 400

    return jsonify({
        "success": True,
        "message": "Jenkins automation Form submitted successfully!",
        "data": {
            "name": name,
            "email": email,
            "message": message
        }
    }), 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)
