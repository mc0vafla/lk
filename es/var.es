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
export QT_QPA_PLATFORMTHEME=qt6ct QT_STYLE_OVERRIDE=kvantum

# env __NV_PRIME_RENDER_OFFLOAD=1 __GLX_VENDOR_LIBRARY_NAME=nvidia __VK_LAYER_NV_optimus=NVIDIA_only
# env DRI_PRIME=0!

