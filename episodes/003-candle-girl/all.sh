#!/bin/bash
# all.sh dir port [workers] : renders seg/*.mp4 at JW width, resumes if stopped
cd /home/claude/$1; export JP=$2 JW=${JW:-1440}; J=${3:-4}
N=$(python3 -c "import json;print(int(round(json.load(open('timing.json'))['T']*30)))"); S=36
job(){ for((a=$1*S;a<N;a+=J*S));do e=$((a+S));[ $e -gt $N ]&&e=$N; f=$(printf seg/%05d.mp4 $a);[ -f $f ]||python3 render.py $a $e >> log$1.txt 2>&1; done; }
for((k=0;k<J;k++));do job $k & done; wait; echo ALLDONE >> log0.txt
