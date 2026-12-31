export function Logo({ color = 'tinta' }: { color?: 'tinta' | 'marfil' }) {
  return (
    <div className={`logo${color === 'marfil' ? ' logo--marfil' : ''}`}>
      <span className="logo__nombre">Dr. Alan Sánchez Gámez</span>
      <span className="logo__esp">
        <i />
        Uroginecología
        <i />
      </span>
    </div>
  )
}
