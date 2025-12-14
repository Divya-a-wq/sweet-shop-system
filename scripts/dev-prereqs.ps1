# Installs common dev prerequisites (Windows) via winget.
# Note: Some installers may require elevation depending on system policy.

winget --version | Out-Null

# Git
winget install --id Git.Git -e --source winget --accept-package-agreements --accept-source-agreements

# Node.js LTS
winget install --id OpenJS.NodeJS.LTS -e --source winget --accept-package-agreements --accept-source-agreements

Write-Host "Done. You may need to restart your terminal for PATH changes to take effect."
