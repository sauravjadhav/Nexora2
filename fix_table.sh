sed -i 's/<div className="w-full font-code-block text-xs">/<div className="w-full font-code-block text-xs overflow-x-auto"><div className="min-w-[300px]">/g' src/screens/ChatScreen.tsx
sed -i 's/))}                 <\/div>                 <\/div>             ) : (/))}                 <\/div><\/div>             ) : (/g' src/screens/ChatScreen.tsx
