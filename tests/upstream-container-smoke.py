"""Check the pinned Analytics MCP image on loopback with networking disabled."""

import json
import os
import subprocess
import time
import urllib.error
import urllib.request

BASE_URL = "http://127.0.0.1:8080"


def check_discovery(server):
    for _ in range(60):
        try:
            with urllib.request.urlopen(
                BASE_URL + "/.well-known/oauth-authorization-server", timeout=2
            ) as response:
                assert response.status == 200
                assert json.load(response)["issuer"].rstrip("/") == BASE_URL
            return
        except urllib.error.URLError:
            if server.poll() is not None:
                raise
            time.sleep(0.2)
    raise TimeoutError("Container loopback did not become ready")


def check_challenge():
    request = urllib.request.Request(
        BASE_URL + "/mcp",
        data=b'{"jsonrpc":"2.0","id":1,"method":"tools/list"}',
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=3):
            raise AssertionError("Anonymous tools/list was not rejected")
    except urllib.error.HTTPError as error:
        assert error.code == 401
        header = error.headers["WWW-Authenticate"]
        assert header.startswith("Bearer ") and "resource_metadata=" in header


def main():
    assert os.getuid() == 10001
    os.environ["GOOGLE_OAUTH_CLIENT_ID"] = "synthetic-local-id"
    os.environ["GOOGLE_OAUTH_CLIENT_SECRET"] = "synthetic-local-only"
    server = subprocess.Popen(
        [
            "analytics-mcp",
            "--transport", "http",
            "--host", "127.0.0.1",
            "--stateless-http",
            "--oauth",
            "--issuer-url", BASE_URL,
        ],
        stdout=subprocess.DEVNULL,
    )
    try:
        check_discovery(server)
        check_challenge()
        print("Container UID 10001, discovery 200, anonymous MCP 401 Bearer with resource metadata.")
    finally:
        server.terminate()
        server.wait(timeout=10)


if __name__ == "__main__":
    main()
