#!/bin/bash
# Quick Action (Automator): junta os MP3 selecionados no Finder em um só.
# Recebe os arquivos como argumentos e ordena pelo nome (sentence-2 antes de sentence-10).
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin"

if [ "$#" -lt 2 ]; then
  osascript -e 'display alert "Juntar MP3" message "Selecione pelo menos dois arquivos MP3."'
  exit 1
fi

mp3s=()
while IFS= read -r f; do
  mp3s+=("$f")
done < <(printf '%s\n' "$@" | grep -i '\.mp3$' | sort -V)

if [ "${#mp3s[@]}" -lt 2 ]; then
  osascript -e 'display alert "Juntar MP3" message "Selecione pelo menos dois arquivos MP3."'
  exit 1
fi

dir="$(dirname "${mp3s[0]}")"
out="$dir/joined-$(basename "$dir").mp3"

list="$(mktemp -t join-mp3)"
links="$(mktemp -d -t join-mp3)"
i=0
for f in "${mp3s[@]}"; do
  i=$((i + 1))
  ln -s "$(cd "$(dirname "$f")" && pwd)/$(basename "$f")" "$links/$(printf '%03d' "$i").mp3"
  printf "file '%s'\n" "$links/$(printf '%03d' "$i").mp3" >> "$list"
done

ffmpeg -hide_banner -loglevel error -y \
  -f concat -safe 0 -i "$list" \
  -c:a copy "$out"
status=$?
rm -rf "$links" "$list"

if [ "$status" -eq 0 ] && [ -s "$out" ]; then
  osascript -e "display notification \"$(basename "$out")\" with title \"MP3 juntado\""
else
  osascript -e 'display alert "Juntar MP3" message "Não foi possível juntar: os arquivos têm formatos diferentes. Troque -c:a copy por -ac 1 -ar 44100 -c:a libmp3lame -b:a 48k."'
fi
