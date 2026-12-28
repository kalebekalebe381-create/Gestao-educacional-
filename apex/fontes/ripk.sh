G=$(cat /tmp/k/grade.txt); cd /tmp/k/k$1; M=$2
python3 - <<'P' > rip.txt
import json
E=json.load(open('edl.json'));n=0
for q in E['seg']: print(f"{q['f0']/E['fps']-.004:.4f} {q['nf']} {n}");n+=q['nf']
P
while read s n o; do ffmpeg -nostdin -y -v error -threads 2 -ss $s -i /mnt/project-files/MVI_$M.MP4 -an -frames:v $n -vf "$G" -q:v 2 -start_number $o fr/%05d.jpg </dev/null & while [ $(jobs -r|wc -l) -ge 2 ];do wait -n;done; done < rip.txt; wait; ls fr|wc -l
