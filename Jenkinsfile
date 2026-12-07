
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Starting CloudPulse CI/CD pipeline'
                checkout scm
            }
        }

        stage('Frontend Build') {
            steps {
                withCredentials([
                    string(credentialsId: 'supabase-url', variable: 'VITE_SUPABASE_URL'),
                    string(credentialsId: 'supabase-anon-key', variable: 'VITE_SUPABASE_ANON_KEY')
                ]) {
                    sh '''
                        npm ci
                        npm run build
                    '''
                }
            }
        }

        stage('Python Agent Tests') {
            steps {
                dir('cloudpulse-agent') {
                    sh '''
                        python3 -m venv .venv
                        . .venv/bin/activate
                        pip install -r requirements.txt

                        SUPABASE_URL=https://example.supabase.co \
                        SUPABASE_SERVICE_ROLE_KEY=test-only-placeholder \
                        python -m pytest -q
                    '''
                }
            }
        }

        stage('Docker Build and Push') {
            steps {
                withCredentials([
                    usernamePassword(
                        credentialsId: 'dockerhub-creds',
                        usernameVariable: 'DOCKERHUB_USER',
                        passwordVariable: 'DOCKERHUB_TOKEN'
                    ),
                    string(credentialsId: 'supabase-url', variable: 'VITE_SUPABASE_URL'),
                    string(credentialsId: 'supabase-anon-key', variable: 'VITE_SUPABASE_ANON_KEY')
                ]) {
                    sh '''
                        set +x
                        IMAGE="$DOCKERHUB_USER/cloudpulse-frontend"

                        docker build \
                            --build-arg VITE_SUPABASE_URL="$VITE_SUPABASE_URL" \
                            --build-arg VITE_SUPABASE_ANON_KEY="$VITE_SUPABASE_ANON_KEY" \
                            -t "$IMAGE:$BUILD_NUMBER" \
                            -t "$IMAGE:latest" .

                        echo "$DOCKERHUB_TOKEN" | docker login \
                            --username "$DOCKERHUB_USER" \
                            --password-stdin

                        trap 'docker logout >/dev/null 2>&1 || true' EXIT

                        docker push "$IMAGE:$BUILD_NUMBER"
                        docker push "$IMAGE:latest"
                    '''
                }
            }
        }

        stage('Deploy with Docker Compose') {
            steps {
                echo 'Deploying CloudPulse'
                sh '''
                    export IMAGE_TAG="$BUILD_NUMBER"

                    docker compose pull frontend
                    docker compose up -d --no-build --force-recreate frontend

                    sleep 3
                    curl -fsS http://localhost:8081/ > /dev/null

                    echo "CloudPulse deployed successfully!"
                '''
            }
        }
    }

    post {
        success {
            echo 'CloudPulse pipeline completed successfully!'
        }
        failure {
            echo 'CloudPulse pipeline failed. Check the console output.'
        }
    }
}
