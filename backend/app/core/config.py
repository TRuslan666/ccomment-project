from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "CComment API"

    database_url: str = (
        "postgresql+psycopg://ccomment_user:change_me@localhost:5432/ccomment"
    )

    cors_origins: list[str] = ["http://localhost:5173"]
    secret_key: str = "development-only-secret-key"
    access_token_expire_minutes: int = 15
    refresh_token_expire_days: int = 7

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()
