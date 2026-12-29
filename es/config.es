include var.es
include aliases.es

alias wm="dbus-run-session win > /dev/null 2>&1"
alias wmt="dbus-run-session win 2>/tmp/win.log"
if test (tty) = "/dev/tty1"
  clear
  wm
end


set prompt = "{user:red} {dir:blue} {sym} "
set rprompt = "{git:yellow}"
set highlight = 1
set autosuggest = 1
set ls_icons = 1
set auto_ls = 1

if is_interactive
  if exists NVIM
    clear
  else
    clear
    if has fastfetch
      fastfetch
      echo ""
    end
  end
end

fn binds
    bind alt-v ""
    bind ctrl-q "sf"
    bind alt-s "da /"
    bind alt-z "echo ''; cache"
    bind alt-x "echo ''; u"
    bind alt-shift-x "echo ''; uu"
    bind alt-c "gss"
    bind alt-w "na"
    bind alt-d "echo''; da -n"
    bind alt-e "ete ~/.config/l/config.json"
end

