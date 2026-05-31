pipeline {
    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    environment {
        ENV = "${params.TEST_ENV ?: 'QA'}"
        HEADLESS = 'true'
    }

    parameters {
        choice(
            name: 'TEST_SUITE',
            choices: ['smoke', 'regression', 'all'],
            description: 'Which test suite to run'
        )
        choice(
            name: 'TEST_ENV',
            choices: ['QA', 'DEV', 'STAGING', 'PROD'],
            description: 'Target environment'
        )
        choice(
            name: 'BROWSER',
            choices: ['chromium', 'firefox', 'webkit', 'edge', 'all'],
            description: 'Browser to run tests on'
        )
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                script {
                    bat 'npm ci'
                }
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                script {
                    def browserFlag = params.BROWSER == 'all' ? '' : params.BROWSER
                    bat "npx playwright install --with-deps ${browserFlag}"
                }
            }
        }

        stage('Run Smoke Tests') {
            when {
                expression { params.TEST_SUITE in ['smoke', 'all'] }
            }
            steps {
                script {
                    def projectFlag = params.BROWSER == 'all' ? '--project=smoke' : "--project=smoke --project=${params.BROWSER}"
                    bat "npx playwright test --project=smoke"
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'test-results/**/*.xml'
                }
            }
        }

        stage('Run Regression Tests') {
            when {
                expression { params.TEST_SUITE in ['regression', 'all'] }
            }
            steps {
                script {
                    bat "npx playwright test --project=regression"
                }
            }
            post {
                always {
                    junit allowEmptyResults: true, testResults: 'test-results/**/*.xml'
                }
            }
        }
    }

    post {
        always {
            script {
                bat 'npm run report:html' // forces report generation
            }
            publishHTML([
                allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'reports/html',
                reportFiles: 'index.html',
                reportName: 'Playwright HTML Report'
            ])
            archiveArtifacts artifacts: 'reports/**/*', fingerprint: true, allowEmptyArchive: true
        }
        failure {
            echo 'Tests failed. Check the HTML report for details.'
        }
        success {
            echo 'All tests passed successfully.'
        }
        cleanup {
            cleanWs()
        }
    }
}
