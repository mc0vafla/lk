zoxide init fish | source

set -Ux ELECTRON_OZONE_PLATFORM_HINT wayland
set -gx JAVA_TOOL_OPTIONS "-Duser.home=$HOME/.local/share/java"
set -gx PROTONPATH ~/.local/share/Steam/compatibilitytools.d/UMU-Proton-10.0-4/
set -gx UMU_RUNTIME_UPDATE 0
set -gx UMU_HTTP_RETRIES 0
set -gx WLR_NO_HARDWARE_CURSORS 1 
set -Ux TERMINAL l-term
set -gx EDITOR ete
set DATE (date +%T)

set -gx XDG_DATA_HOME   "$HOME/.local/share"
set -gx XDG_CONFIG_HOME "$HOME/.config"
set -gx XDG_STATE_HOME  "$HOME/.local/state"
set -gx XDG_CACHE_HOME  "$HOME/.cache"
set -gx CUDA_CACHE_PATH "$XDG_CACHE_HOME/nv"
set -gx GTK2_RC_FILES   "$XDG_CONFIG_HOME/gtk-2.0/gtkrc"
alias nvidia-settings="nvidia-settings --config=$XDG_CONFIG_HOME/nvidia/settings"

export GIT_SSH_COMMAND="ssh -i /home/helminth/.ssh/id_ed25519"
export QT_QPA_PLATFORMTHEME=qt5ct QT_STYLE_OVERRIDE=kvantum

alias jk="mv ~/Downloads/*.c ./"
alias jh="mv ~/Downloads/*.h ./"
alias jkk="mv ~/Downloads/Makefile ./"

alias wm="dbus-run-session win > /dev/null 2>&1"
if test (tty) = "/dev/tty1"
  clear
  wm
end

function run
    if test (count $argv) -eq 0
        echo "Usage: run <command> [arguments]"
        return 1
    end
    $argv > /dev/null 2>&1 &
    disown
end
alias j="run"

function na 
  j fm $PWD
end

function gss
  cd ~/.config > /dev/null 2>&1
  set gs (gd)
  if test -n "$gs"
    gs; gp
  else
    echo "git tree clean"
  end
  cd > /dev/null 2>&1
end

alias cd="z"
function z
  __zoxide_z $argv
  if test $status -eq 0
    lsd
  end
end

set -g fish_greeting ""
function fish_prompt
  set -l last_status $status
  set -l blue (set_color blue)
  set -l magenta (set_color red)
  set -l terracotta (set_color yellow)
  set -l normal (set_color normal)
  set -l prompt_status ""
  if test $last_status -ne 0
    set prompt_status (set_color red)"❯"$normal
  else
    set prompt_status "$terracotta❯$normal"
  end
  echo -n -s "$magenta"$USER" "$blue(prompt_pwd)" "$prompt_status" "
end
function fish_right_prompt
  set -l last_status $status
  set -l pink (set_color yellow)
  set -l normal (set_color normal)
  if fish_git_prompt > /dev/null
    echo -n -s "$pink"(fish_git_prompt)"$normal"
  end
end
if test "$USER" = "helminth"
  if set -q NVIM
    clear
  else 
    clear
    fastfetch
    echo ""
  end
end

alias "..."="cd ..; cd .."
alias "...."="cd ..; cd ..; cd .."
alias ss="exec fish"
alias rp="commandline -f repaint"
alias ll="lsd -alF"
alias l="lsd -a"
alias ls="lsd"
alias sl="ls"
alias dc="cd"
alias mk="mkdir -p"
alias e="lsblk -f"

alias i="paru -S"
alias is="paru -Ss"
alias wha="paru -Qs"
alias u="doas pacman -Syu"
alias uu="paru -Syu"
alias aurwha="pacman -Qm"
alias del="doas pacman -Rsnv"
alias qq="doas ete /etc/pacman.conf"
alias mr="doas ete /etc/pacman.d/mirrorlist"

alias gd="git diff"
alias gs="git add . && git commit -m $DATE"
alias gp="git push"
alias gl="git remote add origin git@github.com:mc0vafla/lk.git"
alias gll="git config --global user.email sssskrol@gmail.com; git config --global user.name mc0vafla"
alias gr="git status"
alias qe="ssh-keygen -t ed25519 -C"

alias o="ete ~/.config/win/config.ini"
alias ff="ete ~/.config/fish/config.fish"

alias 321='doas reboot'
alias 123='doas poweroff'
alias rute="doas chown -R helminth:helminth ."
alias gimmeinit="doas mkinitcpio -p linux-zen"
alias upd-grub="doas grub-mkconfig -o /boot/grub/grub.cfg"

alias pw="pw-top"
alias f="fastfetch; echo ''"
alias ms="rivalcfg --z1 52263E --z2 52263E --z3 52263E"

alias b="btop"
alias m="ete"
alias fd="fd -H --absolute-path -i"
alias rg="rg -. -S"
alias tre="tre -a"

alias dwvd="yt-dlp --cookies-from-browser 'firefox:/home/helminth/.config/zen/fguebmgn.Default (release)' --js-runtimes quickjs --merge-output-format mp4 -f 'bestvideo[height<=1080]+bestaudio/best[height<=1080]'"

# env __NV_PRIME_RENDER_OFFLOAD=1 __GLX_VENDOR_LIBRARY_NAME=nvidia __VK_LAYER_NV_optimus=NVIDIA_only
# env DRI_PRIME=0!

alias ap="cd /usr/share/applications/"
alias p="doas update-desktop-database /usr/share/applications/"
alias fah1="umu-run '~/Desktop/fah1/Game.exe'"
alias fah2="umu-run '~/Desktop/fah2/Game.exe'"
alias votv="umu-run '~/Desktop/votv/VotV.exe'"
alias isaac="cd ~/Desktop/isaac; umu-run isaac-ng.exe"
alias dsr="cd ~/Desktop/dsr/; umu-run DarkSoulsRemastered.exe"
alias cu="cd ~/Desktop/cu/; umu-run CasualtiesUnknown.exe"
alias er="cd ~/Desktop/er/; umu-run eldenring.exe"

function fish_user_key_bindings
  bind alt-v ""
  bind ctrl-q "br; rp"
  bind alt-s "doas dua i / -i /mnt; rp"
  bind alt-c "gss; rp"
  bind alt-w "na; rp"
  bind alt-d "echo ''; dua .; rp"
  bind alt-e "ete ~/.config/l/config.json; rp"
end
