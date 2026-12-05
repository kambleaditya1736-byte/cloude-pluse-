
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
                echo 'Building CloudPulse frontend'
                sh 'npm ci'
                sh 'npm run build'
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
