fn gss
  cd ~/.config > /dev/null 2>&1
  set gs (gd)
  echo ""
  if test -n "$gs"
    gs; gp
  else
    echo "git tree clean"
  end
  cd > /dev/null 2>&1
end

fn run
	if test (count $argv) -eq 0
		echo "Usage: run <command> [arguments]"
		return 1
	end
	$argv > /dev/null 2>&1 &
	disown
end
alias j="run"

fn na 
  j fm $PWD
end

alias jk="mv ~/Downloads/main.c ./"
alias jkk="mv ~/Downloads/Makefile ./"

alias ".." = "cd .."
alias "..."="cd ..; cd .."
alias "...."="cd ..; cd ..; cd .."
alias ss="source ~/.config/es/config.es"
alias rp="commandline -f repaint"
alias ll="ls -alF"
alias l="ls -a"
alias ls="ls"
alias sl="ls"
alias dc="cd"
alias mk="mkdir -p"
alias e="lsblk -f"

alias i="doas pacman -S"
alias is="pacman -Ss"
alias wha="pacman -Qs"
alias qi="pacman -Qi"
alias u="doas pacman -Syu"
alias uu="paru -Syu"
alias aurwha="pacman -Qm"
alias del="doas pacman -Rsnv"
alias ad="pacman -Qdtq | doas pacman -Rns -"
alias qq="doas ete /etc/pacman.conf"
alias mr="doas ete /etc/pacman.d/mirrorlist"
alias cache="doas rm -rf /var/cache/pacman/pkg/download*; paru -Scc"

alias gd="git diff"
alias gs="git add . && git commit -m $DATE"
alias gp="git push"
alias gl="git remote add origin git@github.com:mc0vafla/lk.git"
alias gll="git config --global user.email sssskrol@gmail.com; git config --global user.name mc0vafla"
alias gr="git status"
alias qe="ssh-keygen -t ed25519 -C"

alias o="ete ~/.config/win/config.ini"
alias ff="ete ~/.config/es/config.es"
alias qd="ete ~/.config/es/aliases.es"
alias xx="ete ~/.config/es/var.es"
alias p="cd ~/.config/es"

alias 321='doas reboot'
alias 123='doas poweroff'
alias rute="doas chown -R helminth:helminth ."
alias gimmeinit="doas mkinitcpio -p linux-zen"
alias upd-grub="doas grub-mkconfig -o /boot/grub/grub.cfg"

alias pw="pw-top"
alias c="clear"
alias f="fastfetch; echo ''"
alias ms="rivalcfg --z1 52263E --z2 52263E --z3 52263E"

alias b="tm -g"
alias m="ete"
alias fd="fd -H --absolute-path -i"
alias rg="rg -. -S"
alias tre="tre -a"

alias ap="cd /usr/share/applications/"
alias apd="doas update-desktop-database /usr/share/applications; update-desktop-database /home/helminth/.local/share/applications"
alias er="cd ~/Desktop/er; umu-run eldenring.exe"
alias votv="cd ~/Desktop/votv; umu-run VotV.exe"
alias dsr="cd ~/Desktop/dsr; umu-run DarkSoulsRemastered.exe"
alias isaac="cd ~/Desktop/isaac; umu-run isaac-ng.exe"
alias fah1="cd ~/Desktop/fah1; umu-run Game.exe"
alias fah2="cd ~/Desktop/fah2; umu-run Game.exe"

alias dwsp="cp '/home/helminth/.config/zen/fguebmgn.Default (release)/cookies.sqlite' /tmp/zen_cookies.sqlite && echo '# Netscape HTTP Cookie File' > ~/.config/yt-dlp/youtube_cookies.txt && sqlite3 -tabs /tmp/zen_cookies.sqlite \"SELECT host, CASE WHEN host LIKE '.%' THEN 'TRUE' ELSE 'FALSE' END, path, CASE WHEN isSecure THEN 'TRUE' ELSE 'FALSE' END, expiry / 1000, name, value FROM moz_cookies WHERE host LIKE '%youtube.com%' OR host LIKE '%google.com%';\" >> ~/.config/yt-dlp/youtube_cookies.txt && rm /tmp/zen_cookies.sqlite"
alias dwvd="dwsp && yt-dlp --cookies ~/.config/yt-dlp/youtube_cookies.txt --js-runtimes quickjs --merge-output-format mp4 -f 'bestvideo[height<=1080]+bestaudio/best[height<=1080]'"

