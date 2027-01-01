cd /home/claude/ep10
while pgrep -f "all.sh ep10" >/dev/null; do sleep 5; done
JW=1080 bash all.sh ep10 8133 3
sed 's#O="-c:v#O="-vf scale=1440:2560:flags=lanczos,unsharp=3:3:0.35 -c:v#' fin_long.sh > fin_up.sh
bash fin_up.sh ep10 everybody-owes-him > fin.txt 2>&1; echo FIN >> fin.txt
