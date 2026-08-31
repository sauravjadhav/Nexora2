#!/bin/bash
FILES=$(find src/screens -name "*.tsx")
FILES="$FILES src/components/TopAppBar.tsx"

for file in $FILES; do
  sed -i 's/text-primary-fixed-dim/text-on-surface-variant/g' "$file"
  sed -i 's/text-secondary-fixed-dim/text-secondary/g' "$file"
  sed -i 's/text-secondary-fixed/text-secondary/g' "$file"
  sed -i 's/text-tertiary-fixed-dim/text-tertiary/g' "$file"
  sed -i 's/border-secondary-fixed-dim/border-secondary/g' "$file"
  sed -i 's/border-secondary-fixed/border-secondary/g' "$file"
  sed -i 's/border-tertiary-fixed-dim/border-tertiary/g' "$file"
  sed -i 's/bg-secondary-fixed\/5/bg-secondary\/5/g' "$file"
  sed -i 's/bg-secondary-fixed\/10/bg-secondary\/10/g' "$file"
  sed -i 's/bg-secondary-fixed\/20/bg-secondary\/20/g' "$file"
  sed -i 's/bg-secondary-fixed-dim/bg-secondary/g' "$file"
  sed -i 's/text-on-secondary-fixed/text-on-secondary/g' "$file"
done
