export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { brand: { DEFAULT:'#FF6B00', hover:'#E05A00', tint:'#FFF4EC' }, ink:'#1E232A', slate2:'#64748B', line:'#E2E8F0', soft:'#F8FAFC' },
    fontFamily: { head:['"Plus Jakarta Sans"','sans-serif'], body:['Inter','sans-serif'], mono:['"JetBrains Mono"','monospace'] }
  } }, plugins: []
}
