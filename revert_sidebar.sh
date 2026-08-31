#!/bin/bash
file="src/components/Sidebar.tsx"

sed -i 's/text-on-surface-variant/text-primary-fixed-dim/g' "$file"
sed -i 's/text-secondary/text-secondary-fixed/g' "$file"
sed -i 's/text-tertiary/text-tertiary-fixed-dim/g' "$file"
sed -i 's/border-secondary/border-secondary-fixed/g' "$file"
sed -i 's/border-tertiary/border-tertiary-fixed-dim/g' "$file"
sed -i 's/bg-secondary\/5/bg-secondary-fixed\/5/g' "$file"
sed -i 's/bg-secondary\/10/bg-secondary-fixed\/10/g' "$file"
sed -i 's/bg-secondary\/20/bg-secondary-fixed\/20/g' "$file"
sed -i 's/text-on-secondary/text-on-secondary-fixed/g' "$file"

sed -i 's/accent-secondary/accent-secondary-fixed/g' "$file"
sed -i 's/bg-primary-container/bg-on-primary-fixed-variant/g' "$file"
sed -i 's/bg-secondary-container/bg-on-secondary-fixed-variant/g' "$file"

sed -i 's/text-on-primary-container/text-on-primary/g' "$file"
