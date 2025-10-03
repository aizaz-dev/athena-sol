#!/bin/bash

# Script to remove old numbered blog components
# This script will check for any imports of these components outside of their own directories

echo "Checking for imports of old blog components..."

# Define list of components to check
COMPONENTS=("Blogfirst" "Blogsecond" "Blogthird" "Blogforth" "Blogfifth" "Blogsixth" "Blogseventh" "Blogeight" "Blogninth" "Blogten")

# Initialize a flag to track if we found any external imports
FOUND_EXTERNAL_IMPORTS=false

for COMPONENT in "${COMPONENTS[@]}"; do
    # Check for imports of this component in files OUTSIDE its own directory
    # We need to exclude component files importing their own styles
    IMPORTS=$(grep -r "import.*$COMPONENT" --include="*.js" --include="*.jsx" --include="*.ts" --include="*.tsx" src/ | grep -v -E "src/app/_components/BlogPages/$COMPONENT/.*import.*$COMPONENT")
    
    # Also filter out self-imports of SCSS files
    FILTERED_IMPORTS=$(echo "$IMPORTS" | grep -v -E "import.*\./$COMPONENT\.scss")
    
    if [ -n "$FILTERED_IMPORTS" ]; then
        echo "WARNING: Found imports of $COMPONENT outside its directory:"
        echo "$FILTERED_IMPORTS"
        FOUND_EXTERNAL_IMPORTS=true
    fi
done

if [ "$FOUND_EXTERNAL_IMPORTS" = true ]; then
    echo "Aborting removal. Please replace the external imports first."
    exit 1
fi

echo "No external imports found. Safe to remove old components."

# Create backup directory
BACKUP_DIR="backup_old_blog_components_$(date +%Y%m%d_%H%M%S)"
mkdir -p $BACKUP_DIR

# Backup and remove each component
echo "Creating backups in $BACKUP_DIR and removing old components..."

for COMPONENT in Blogfirst Blogsecond Blogthird Blogforth Blogfifth Blogsixth Blogseventh Blogeight Blogninth Blogten; do
    COMPONENT_PATH="src/app/_components/BlogPages/$COMPONENT"
    
    if [ -d "$COMPONENT_PATH" ]; then
        # Create backup
        cp -r "$COMPONENT_PATH" "$BACKUP_DIR/"
        echo "Backed up $COMPONENT_PATH"
        
        # Remove component
        rm -rf "$COMPONENT_PATH"
        echo "Removed $COMPONENT_PATH"
    else
        echo "Component $COMPONENT_PATH not found, skipping"
    fi
done

echo "All old blog components have been backed up and removed."
echo "If you need to restore any components, they are available in the $BACKUP_DIR directory."
echo "Complete! Your codebase now uses only the new descriptively-named blog components." 