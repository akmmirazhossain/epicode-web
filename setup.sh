
RepoName="epicode-web" 

# 1) Init git
git init

# 2) Create .gitignore
cat <<EOF > .gitignore
# OS files
.DS_Store
Thumbs.db

# Environment / secrets
.env
.env.local
*.env

# Dependencies
node_modules/
.next/
vendor/
__pycache__/
*.pyc

# Build output
dist/
build/
out/
*.egg-info/

# IDE / editor
.vscode/
.idea/
*.swp

# Logs
*.log
npm-debug.log*
EOF

# 3) Initial commit
git add .
git commit -m "Initial commit"

# 4) Create branches
git branch -M dev
git branch test
git branch live

# 5) Create private GitHub repo
gh repo create "$RepoName" --private --source=. --remote=origin

# 6) Push all branches
git push -u origin dev
git push -u origin test
git push -u origin live

# 7) Set dev as default branch
gh repo edit --default-branch dev
