     <Card>
                <CardTitle icon={BarChart3} color="text-violet-400">
                  GITHUB STATS
                </CardTitle>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-2xl font-bold text-[var(--text-primary)]">342</p>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1">
                      Total Contributions
                    </p>
                    <p className="text-[10px] text-[var(--text-faint)]">All Time</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-2xl font-bold text-orange-400">
                      5 <Flame size={18} />
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1">
                      Current Streak
                    </p>
                    <p className="text-[10px] text-[var(--text-faint)]">Jun 28 – Jul 2</p>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-2xl font-bold text-amber-400">
                      30 <Trophy size={18} />
                    </div>
                    <p className="text-[11px] text-[var(--text-muted)] mt-1">
                      Longest Streak
                    </p>
                    <p className="text-[10px] text-[var(--text-faint)]">Apr 28 – May 21</p>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-sm font-semibold text-blue-400 mb-4">
                  Overall Stats
                </h3>
                <ul className="space-y-3">
                  {overallStats.map((s) => (
                    <li
                      key={s.label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="flex items-center gap-2 text-[var(--text-muted)]">
                        <s.icon size={14} />
                        {s.label}
                      </span>
                      <span className="text-[var(--text-primary)] font-medium">
                        {s.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </Card>