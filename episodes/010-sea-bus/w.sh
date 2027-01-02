# w.sh seconds : wait, then say how far the render is; starts it again if it died
cd /home/claude/ep11; n=0; while [ $n -lt $1 ]; do sleep 15; n=$((n+15)); grep -q ALLDONE log0.txt && break; done
pgrep -f serve.py >/dev/null || (JP=8135 JD=/home/claude/ep11 setsid nohup python3 serve.py >/dev/null 2>&1 &)
grep -q ALLDONE log0.txt || pgrep -f all.sh >/dev/null || { echo RESTART; sleep 1; (JW=1440 JP=8135 setsid nohup bash all.sh >> all.txt 2>&1 &); }
ls seg | grep -vc tmp; tail -qn1 log0.txt log51.txt; date
