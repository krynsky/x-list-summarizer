module.exports = {
    run: [
        {
            method: "shell.run",
            params: {
                message: "python -m venv venv"
            }
        },
        {
            method: "shell.run",
            params: {
                venv: "venv",
                message: "pip install uv"
            }
        },
        {
            method: "shell.run",
            params: {
                venv: "venv",
                message: "uv pip install -r requirements.txt"
            }
        },
        {
            method: "shell.run",
            params: {
                venv: "venv",
                message: "python apply_twikit_patches.py"
            }
        },
        {
            // Only seed a default config on first install — never overwrite an
            // existing config.json (it holds the user's API keys and lists)
            when: "{{!exists('config.json')}}",
            method: "fs.write",
            params: {
                path: "config.json",
                json2: {
                    "summarization": {
                        "provider": "ollama",
                        "options": {
                            "ollama": {
                                "model": "qwen2.5:7b",
                                "endpoint": "http://localhost:11434"
                            },
                            "lmstudio": {
                                "model": "local-model",
                                "endpoint": "http://localhost:1234/v1"
                            },
                            "groq": {
                                "model": "llama-3.3-70b-versatile",
                                "endpoint": "https://api.groq.com/openai/v1",
                                "api_key": ""
                            },
                            "claude": {
                                "model": "claude-3-5-sonnet-20240620",
                                "api_key": ""
                            },
                            "openai": {
                                "model": "gpt-4o",
                                "base_url": "https://api.openai.com/v1",
                                "api_key": ""
                            },
                            "generic_openai": {
                                "model_id": "local-model",
                                "base_url": "http://localhost:8000/v1",
                                "api_key": ""
                            }
                        }
                    },
                    "twitter": {
                        "list_urls": [],
                        "max_tweets": 100,
                        "list_owner": null,
                        "max_scrolls": 5,
                        "headless_after_auth": true,
                        "fetch_method": "twikit",
                        "api_bearer_token": ""
                    }
                }
            }
        },
        {
            method: "fs.make",
            params: {
                path: "output"
            }
        },
        {
            method: "fs.make",
            params: {
                path: "browser_session"
            }
        },
        {
            method: "notify",
            params: {
                html: "✅ Installation complete! Next step: Login to X"
            }
        }
    ]
}
