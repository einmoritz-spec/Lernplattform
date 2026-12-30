# bash alle.sh ziel SK spp [art-kleid ...]
cd /tmp/alpen; . v/bin/activate; z=$1; s=$2; p=$3; shift 3; for a in ${@:-breit-gruen handy-gruen breit-schnee handy-schnee}; do SK=$s python matte.py ${a%-*} ${a#*-} $z/$a $p plan,farbe,maske,ao,licht 2>&1 | grep ">>\|Error"; done; echo FERTIG
