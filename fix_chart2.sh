sed -i '/CTX: <span className="text-secondary">4,092<\/span> \/ 32k/!b;n;a\
                                </div>\
                              )}\
                              {step3State === '"'finished'"' && sessionId === '"'financial'"' && (\
                                <div className="'"mt-4 p-4 bg-surface-container-lowest border border-outline-variant rounded shadow-sm"'">\
                                  <h3 className="'"font-code-block text-sm font-bold text-on-surface mb-4 flex items-center gap-2"'">\
                                    <BarChart2 className="'"w-4 h-4 text-secondary"'" />\
                                    Generated Matplotlib Chart (EBITDA Variance)\
                                  </h3>\
                                  <div className="'"h-64 w-full"'">\
                                    <ResponsiveContainer width="'"100%"'" height="'"100%"'">\
                                      <BarChart data={mockChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>\
                                        <CartesianGrid strokeDasharray="'"3 3"'" stroke="'"#475569"'" vertical={false} />\
                                        <XAxis dataKey="'"name"'" stroke="'"#94a3b8"'" fontSize={12} tickLine={false} axisLine={false} />\
                                        <YAxis stroke="'"#94a3b8"'" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />\
                                        <Tooltip \
                                          contentStyle={{ backgroundColor: '"'#0b1d2d'"', borderColor: '"'#38485a'"', color: '"'#f8fafc'"' }}\
                                          itemStyle={{ color: '"'#6ffbbe'"' }}\
                                          cursor={{ fill: '"'#38485a'"', opacity: 0.4 }}\
                                        />\
                                        <Bar dataKey="'"projected"'" name="'"Projected"'" fill="'"#b7c8de"'" radius={[4, 4, 0, 0]} />\
                                        <Bar dataKey="'"actual"'" name="'"Actual"'" fill="'"#6ffbbe"'" radius={[4, 4, 0, 0]} />\
                                      </BarChart>\
                                    </ResponsiveContainer>\
                                  </div>\
' src/screens/ChatScreen.tsx
