#!/bin/zsh
cd "${0:A:h}" || exit 1
url=http://localhost:8080/
if curl --noproxy '*' -fsS --max-time 2 "$url" | grep -q 'Zhanghao Chen'; then
  open "$url"
else
  (sleep 1; open "$url") &
  exec ./run_server.sh
fi
