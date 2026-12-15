; Installer der Lernplattform – wird von bauen.sh mit makensis gebaut (kein Wine nötig).
; Nur für den aktuellen Benutzer, ohne Admin-Rechte. Steht unter Einstellungen › Apps und lässt sich dort deinstallieren.
; Übergeben von bauen.sh: VERSION, VIVERSION, AUSGABE, BILDERZIP, GROESSE_KB
; Die Grundschul-Bilder liegen als Zip neben dem Installer und werden mit dem in Windows eingebauten tar.exe entpackt.
Unicode true
ManifestDPIAware true
RequestExecutionLevel user
SetCompressor /SOLID lzma
SetCompressorDictSize 64

!define NAME "Lernplattform"
!define UKEY "Software\Microsoft\Windows\CurrentVersion\Uninstall\Lernplattform"
!define APPKEY "Software\Lernplattform"

Name "${NAME}"
OutFile "${AUSGABE}"
InstallDir "$LOCALAPPDATA\Programs\${NAME}"
InstallDirRegKey HKCU "${APPKEY}" "InstallLocation"
BrandingText " "

VIProductVersion "${VIVERSION}"
VIAddVersionKey /LANG=1031 "ProductName" "${NAME}"
VIAddVersionKey /LANG=1031 "FileDescription" "${NAME} – Installation"
VIAddVersionKey /LANG=1031 "CompanyName" "Moritz"
VIAddVersionKey /LANG=1031 "LegalCopyright" "Moritz"
VIAddVersionKey /LANG=1031 "FileVersion" "${VERSION}"
VIAddVersionKey /LANG=1031 "ProductVersion" "${VERSION}"

!include "MUI2.nsh"
!define MUI_ICON "res\icon.ico"
!define MUI_UNICON "res\icon.ico"
!define MUI_ABORTWARNING
!define MUI_FINISHPAGE_RUN "$INSTDIR\${NAME}.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Lernplattform jetzt starten"

!insertmacro MUI_PAGE_DIRECTORY
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "German"

!macro Beenden
  ; laufende Lernplattform schließen, damit Dateien ersetzt/entfernt werden können
  nsExec::Exec 'taskkill /IM "${NAME}.exe" /F'
  Pop $0
  Sleep 800
!macroend

Function .onInit
  IfFileExists "$EXEDIR\${BILDERZIP}" +3
    MessageBox MB_OK|MB_ICONEXCLAMATION "Die Datei ${BILDERZIP} fehlt.$\n$\nBitte lege sie in denselben Ordner wie dieses Installationsprogramm und starte es noch einmal."
    Abort
FunctionEnd

Section "Lernplattform" SecHaupt
  SetShellVarContext current
  !insertmacro Beenden
  RMDir /r "$INSTDIR\resources\web"
  SetOutPath "$INSTDIR"
  ; alte Programmdateien entfernen (nur die eigenen, nie den ganzen Ordner)
  !include "dateien_weg.nsh"
  !include "dateien_rein.nsh"
  ; Bilder entpacken
  DetailPrint "Bilder werden entpackt …"
  StrCpy $1 "$WINDIR\Sysnative\tar.exe"
  IfFileExists $1 +2
    StrCpy $1 "$SYSDIR\tar.exe"
  nsExec::ExecToLog '"$1" -xf "$EXEDIR\${BILDERZIP}" -C "$INSTDIR\resources\web"'
  Pop $0
  StrCmp $0 "0" +3
    MessageBox MB_OK|MB_ICONEXCLAMATION "Die Bilder konnten nicht entpackt werden (Fehler $0). Die Lernplattform läuft trotzdem, nur ohne Grundschul-Bilder."
    DetailPrint "Bilder: Fehler $0"
  WriteUninstaller "$INSTDIR\Deinstallieren.exe"

  CreateShortCut "$SMPROGRAMS\${NAME}.lnk" "$INSTDIR\${NAME}.exe" "" "$INSTDIR\${NAME}.exe" 0
  CreateShortCut "$DESKTOP\${NAME}.lnk" "$INSTDIR\${NAME}.exe" "" "$INSTDIR\${NAME}.exe" 0

  WriteRegStr HKCU "${APPKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UKEY}" "DisplayName" "${NAME}"
  WriteRegStr HKCU "${UKEY}" "DisplayIcon" "$INSTDIR\${NAME}.exe,0"
  WriteRegStr HKCU "${UKEY}" "DisplayVersion" "${VERSION}"
  WriteRegStr HKCU "${UKEY}" "Publisher" "Moritz"
  WriteRegStr HKCU "${UKEY}" "InstallLocation" "$INSTDIR"
  WriteRegStr HKCU "${UKEY}" "UninstallString" '"$INSTDIR\Deinstallieren.exe"'
  WriteRegStr HKCU "${UKEY}" "QuietUninstallString" '"$INSTDIR\Deinstallieren.exe" /S'
  WriteRegDWORD HKCU "${UKEY}" "NoModify" 1
  WriteRegDWORD HKCU "${UKEY}" "NoRepair" 1
  WriteRegDWORD HKCU "${UKEY}" "EstimatedSize" ${GROESSE_KB}
SectionEnd

Section "Uninstall"
  SetShellVarContext current
  !insertmacro Beenden
  RMDir /r "$INSTDIR\resources\web"
  !include "dateien_weg.nsh"
  Delete "$INSTDIR\Deinstallieren.exe"
  RMDir "$INSTDIR"
  Delete "$SMPROGRAMS\${NAME}.lnk"
  Delete "$DESKTOP\${NAME}.lnk"
  DeleteRegKey HKCU "${UKEY}"
  DeleteRegKey HKCU "${APPKEY}"
  ; gespeicherte Blätter, Lernstand usw. nur auf Wunsch löschen
  IfSilent fertig
  MessageBox MB_YESNO|MB_ICONQUESTION|MB_DEFBUTTON2 "Auch alle gespeicherten Daten löschen (Arbeitsblätter, Lernstand, Einstellungen)?$\n$\nBei „Nein“ bleiben sie erhalten und sind nach einer neuen Installation wieder da." IDNO fertig
  RMDir /r "$APPDATA\${NAME}"
  fertig:
SectionEnd
