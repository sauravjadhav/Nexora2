#!/bin/bash
# 1. Add isArtifactOpen state
sed -i '/const \[isDownloaded, setIsDownloaded\] = useState(false);/a \
  const [isArtifactOpen, setIsArtifactOpen] = useState(false);' src/screens/ChatScreen.tsx

# 2. Reset isArtifactOpen in useEffect
sed -i '/setUserMessages(\[\]);/a \
    setIsArtifactOpen(false);' src/screens/ChatScreen.tsx

# 3. Add the "View Artifact" button in the finished state
sed -i '/Generated Matplotlib Chart (EBITDA Variance)/!b;n;n;n;n;n;n;n;n;n;n;n;n;n;n;n;n;n;n;n;n;n;a\
                                <div className="mt-4">\
                                  <button onClick={() => setIsArtifactOpen(true)} className="bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/30 transition-colors font-code-block text-xs font-bold px-4 py-2.5 rounded flex items-center gap-2 cursor-pointer shadow-sm">\
                                    <FileText className="w-4 h-4" />\
                                    VIEW GENERATED SPREADSHEET\
                                  </button>\
                                </div>' src/screens/ChatScreen.tsx

# Actually, the button should be generic. Wait, the block above is only for financial.
