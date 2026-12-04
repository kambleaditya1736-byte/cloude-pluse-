from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', extra='ignore')

    supabase_url: str
    supabase_service_role_key: str
    api_host: str = '127.0.0.1'
    api_port: int = 8000
    cors_origins: str = 'http://localhost:5173'


settings = Settings()
