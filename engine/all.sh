N=$(python3 -c "import json;print(int(round(json.load(open(\"timing.json\"))[\"T\"]*30)))"); S=51
job(){ for((a=$1;a<N;a+=2*S));do e=$((a+S));[ $e -gt $N ]&&e=$N; f=$(printf seg/%05d.mp4 $a);[ -f $f ]||python3 render.py $a $e >> log$1.txt 2>&1; done; }
job 0 & job $S & wait; echo ALLDONE >> log0.txt
