((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var B,C,A={
crT(d,e,f){var w=null,v=new B.xd(C.CU,d,x.c),u=new B.xd(C.ow,d,x.c)
u=new A.ay1(v,u)
u.adQ(d,w,e,w)
v.r=A.cSD(u)
return u},
cSA(d,a0){var w="Livres",v="Ancien Testament",u="Nouveau Testament",t="Param\xe8tres",s="G\xe9rer les Bibles",r="Verset du jour",q="Menu de d\xe9bogage",p="Annuler",o="Fermer",n="Signets",m="Notes",l="Surlignages",k="Soulign\xe9",j="Continuer",i="Supprimer",h="Suppression...",g="Red\xe9marrer l'application",f="Synchroniser",e="Apparence"
switch(a0){case"reader.toolbar.copy":e="Copier"
break
case"reader.toolbar.copied_to_clipboard":e="Versets copi\xe9s dans le presse-papiers"
break
case"reader.toolbar.copy_failed":e="Impossible de copier ces versets"
break
case"reader.toolbar.note":e="Note"
break
case"reader.toolbar.bookmark":e="Signet"
break
case"reader.toolbar.compare":e="Comparer"
break
case"reader.highlighter.button":e="Surligner : choisir une couleur"
break
case"reader.highlighter.tray":e="Couleurs de surlignage"
break
case"reader.highlighter.clear":e="Effacer le surlignage"
break
case"reader.highlighter.colors.yellow":e="Jaune"
break
case"reader.highlighter.colors.green":e="Vert"
break
case"reader.highlighter.colors.pink":e="Rose"
break
case"reader.highlighter.colors.blue":e="Bleu"
break
case"reader.highlighter.colors.orange":e="Orange"
break
case"reader.highlighter.colors.purple":e="Violet"
break
case"reader.parallel_pane.close_tooltip":e="Fermer la lecture parall\xe8le"
break
case"reader.parallel_pane.resize_label":e="Redimensionner les deux volets"
break
case"reader.comparison_sheet.error":e=new A.c4A()
break
case"reader.comparison_sheet.title":e="Choisissez une version \xe0 comparer"
break
case"reader.comparison_sheet.no_catalog":e="Aucun catalogue"
break
case"reader.comparison_sheet.selection.selected_count":e=new A.c4B()
break
case"reader.navigation.books":e=w
break
case"reader.navigation.intro":e="Intro"
break
case"reader.navigation.old_testament":e=v
break
case"reader.navigation.new_testament":e=u
break
case"reader.navigation.tooltip.search":e="Rechercher"
break
case"reader.navigation.tooltip.more":e="Plus"
break
case"reader.navigation.menu.appearance":break
case"reader.navigation.menu.settings":e=t
break
case"reader.navigation.menu.manage_bibles":e=s
break
case"reader.navigation.menu.daily_verse":e=r
break
case"reader.navigation.menu.debug":e=q
break
case"reader.navigation.tabs.close_confirm_title":e="Fermer l'onglet"
break
case"reader.navigation.tabs.close_confirm_message":e=new A.c4C()
break
case"reader.navigation.tabs.close_confirm_cancel":e=p
break
case"reader.navigation.tabs.close_confirm_close":e=o
break
case"reader.navigation.exit_dialog.title":e="Quitter l'application ?"
break
case"reader.navigation.exit_dialog.message":e=y.bP
break
case"reader.navigation.exit_dialog.cancel":e=p
break
case"reader.navigation.exit_dialog.exit":e="Quitter"
break
case"goto.hint":e="Aller vers un verset"
break
case"goto.hint_examples.0":e="1 Pierre 5:7"
break
case"goto.hint_examples.1":e="1pi 5 7"
break
case"goto.hint_examples.2":e="1p57"
break
case"goto.empty_text":e="\xc9crivez pour aller \xe0 votre verset..."
break
case"goto.jump_to":e="ALLER VERS"
break
case"goto.scan.open":e="Scanner une r\xe9f\xe9rence"
break
case"goto.scan.hint":e=y.ag
break
case"goto.scan.capture":e="Prendre une photo"
break
case"goto.scan.none_in_image":e=y.R
break
case"goto.scan.gallery":e="Choisir une image"
break
case"goto.scan.last_image":e="Derni\xe8re image"
break
case"goto.scan.delete_image":e="Supprimer cette image"
break
case"goto.scan.back_to_camera":e="Revenir \xe0 la cam\xe9ra"
break
case"goto.scan.flash":e="Flash"
break
case"goto.scan.close":e=o
break
case"goto.scan.permission_text":e=y.K
break
case"goto.scan.permission_allow":e="Autoriser la cam\xe9ra"
break
case"goto.scan.permission_settings":e="Ouvrir les param\xe8tres"
break
case"goto.scan.camera_error":e="La cam\xe9ra n'a pas pu d\xe9marrer"
break
case"goto.scan.read_error":e="Cette image n'a pas pu \xeatre lue"
break
case"library.title":e="Biblioth\xe8que"
break
case"library.tabs.bookmarks":e=n
break
case"library.tabs.notes":e=m
break
case"library.tabs.highlights":e=l
break
case"library.filter.book":e="Livre"
break
case"library.filter.all_books":e="Tous les livres"
break
case"library.filter.books_count":e=new A.c4N()
break
case"library.filter.no_match":e="Aucun r\xe9sultat pour ces filtres"
break
case"library.filter.clear":e="Effacer les filtres"
break
case"library.colors.brown":e="Marron"
break
case"library.colors.yellow":e="Jaune"
break
case"library.colors.green":e="Vert"
break
case"library.colors.blue":e="Bleu"
break
case"library.colors.purple":e="Violet"
break
case"library.colors.orange":e="Orange"
break
case"library.colors.red":e="Rouge"
break
case"library.colors.grey":e="Gris"
break
case"library.empty.notes.title":e="Aucune note pour le moment"
break
case"library.empty.notes.subtitle":e=y.bd
break
case"library.empty.highlights.title":e="Aucun surlignage pour le moment"
break
case"library.empty.highlights.subtitle":e=y.c5
break
case"bookmarks.title":e=n
break
case"bookmarks.empty.title":e="Aucun signet pour le moment"
break
case"bookmarks.empty.subtitle":e=y.O
break
case"bookmarks.dialog.name":e="Nom"
break
case"bookmarks.sheet.add_here":e="Ajouter un signet ici"
break
case"bookmarks.sheet.move_existing":e="D\xe9placer le signet existant ici"
break
case"bookmarks.sheet.moved":e=new A.c4Y()
break
case"bookmarks.sheet.color":e="Couleur du signet"
break
case"notes.editor.new_document":e="Nouveau document"
break
case"notes.editor.delete_note_tooltip":e="Supprimer la note"
break
case"notes.editor.placeholder":e="Commencez \xe0 \xe9crire\u2026"
break
case"notes.editor.dialog.delete_title":e="Supprimer la note ?"
break
case"notes.editor.dialog.delete_content":e=y.h
break
case"notes.editor.dialog.discard_title":e="Ignorer les modifications ?"
break
case"notes.editor.dialog.discard_content":e=y.P
break
case"notes.editor.dialog.discard_changes":e="Ignorer"
break
case"notes.editor.toolbar.text":e="Texte"
break
case"notes.editor.toolbar.paragraph":e="Paragraphe"
break
case"notes.editor.toolbar.align":e="Aligner"
break
case"notes.editor.toolbar.text_style":e="STYLE DE TEXTE"
break
case"notes.editor.toolbar.paragraph_title":e="PARAGRAPHE"
break
case"notes.editor.toolbar.alignment_indent":e="ALIGNEMENT ET RETRAIT"
break
case"notes.editor.toolbar.items.underline":e=k
break
case"notes.editor.toolbar.items.strikethrough":e="Barr\xe9"
break
case"notes.editor.toolbar.items.code":e="Code"
break
case"notes.editor.toolbar.items.superscript":e="Exposant"
break
case"notes.editor.toolbar.items.subscript":e="Indice"
break
case"notes.editor.toolbar.items.h1":e="H1"
break
case"notes.editor.toolbar.items.h2":e="H2"
break
case"notes.editor.toolbar.items.h3":e="H3"
break
case"notes.editor.toolbar.items.bullet":e="Liste \xe0 puces"
break
case"notes.editor.toolbar.items.numbered":e="Liste num\xe9rot\xe9e"
break
case"notes.editor.toolbar.items.checklist":e="Liste de contr\xf4le"
break
case"notes.editor.toolbar.items.quote":e="Citation"
break
case"notes.editor.toolbar.items.code_block":e="Bloc de code"
break
case"notes.editor.toolbar.items.left":e="Gauche"
break
case"notes.editor.toolbar.items.center":e="Centrer"
break
case"notes.editor.toolbar.items.right":e="Droite"
break
case"notes.editor.toolbar.items.justify":e="Justifier"
break
case"notes.editor.toolbar.items.rtl":e="RTL (Droite \xe0 gauche)"
break
case"notes.editor.toolbar.items.indent_increase":e="Augmenter le retrait"
break
case"notes.editor.toolbar.items.indent_decrease":e="Diminuer le retrait"
break
case"notes.editor.toolbar.tooltip.bold":e="Gras"
break
case"notes.editor.toolbar.tooltip.italic":e="Italique"
break
case"notes.editor.toolbar.tooltip.underline":e=k
break
case"settings.title":e=t
break
case"settings.sections.appearance":break
case"settings.sections.reading":e="Lecture"
break
case"settings.sections.data":e="Donn\xe9es et sauvegarde"
break
case"settings.sections.sync":e="Synchronisation Google Drive"
break
case"settings.sections.about":e="\xc0 propos"
break
case"settings.sections.copy":e="Copie"
break
case"settings.sections.daily_verse":e=r
break
case"settings.summaries.appearance":e="Th\xe8me, langue, police et taille du texte"
break
case"settings.summaries.reading":e="Notes, format de copie et verset du jour"
break
case"settings.summaries.data":e=y.J
break
case"settings.summaries.sync":e=y.aY
break
case"settings.summaries.about":e="Mises \xe0 jour, version et informations"
break
case"settings.copy.headings":e="Titres"
break
case"settings.copy.footnotes":e="Notes de bas de page"
break
case"settings.copy.verse_numbers":e="Num\xe9ros de verset"
break
case"settings.copy.before":e="Avant"
break
case"settings.copy.after":e="Apr\xe8s"
break
case"settings.copy.line_break":e="Ajouter un saut de ligne"
break
case"settings.copy.sample_heading":e="Au commencement"
break
case"settings.copy.sample_verse":e="Au commencement, Dieu cr\xe9a"
break
case"settings.copy.sample_note":e="Une note"
break
case"settings.export.title":e="Exporter les donn\xe9es"
break
case"settings.export.subtitle":e=y.U
break
case"settings.export.dialog_title":e="Sauvegarder les donn\xe9es export\xe9es"
break
case"settings.export.success":e="Donn\xe9es export\xe9es avec succ\xe8s !"
break
case"settings.export.failed":e=new A.c58()
break
case"settings.export.not_saved":e="Vos donn\xe9es n'ont pas \xe9t\xe9 sauvegard\xe9es."
break
case"settings.export.backup_first.title":e="Sauvegarder vos donn\xe9es d'abord ?"
break
case"settings.export.backup_first.body":e=y.c
break
case"settings.export.backup_first.save":e="Sauvegarder"
break
case"settings.import.title":e="Importer des donn\xe9es"
break
case"settings.import.subtitle":e=y.f
break
case"settings.import.mode_title":e="Que faire de vos donn\xe9es ?"
break
case"settings.import.mode_replace":e="Remplacer mes donn\xe9es"
break
case"settings.import.replace_hint":e=y.v
break
case"settings.import.mode_merge":e="Fusionner avec mes donn\xe9es"
break
case"settings.import.merge_hint":e=y.y
break
case"settings.import.success":e="Donn\xe9es import\xe9es avec succ\xe8s !"
break
case"settings.import.failed":e=new A.c59()
break
case"settings.import.step":e=new A.c5a()
break
case"settings.import.required":e="Utilis\xe9es dans vos onglets"
break
case"settings.import.optional":e="Autres Bibles"
break
case"settings.import.select_all":e="Tout s\xe9lectionner"
break
case"settings.import.deselect_all":e="Tout d\xe9s\xe9lectionner"
break
case"settings.import.installed":e="Install\xe9e"
break
case"settings.import.will_download":e="Sera t\xe9l\xe9charg\xe9e"
break
case"settings.import.unavailable":e="Non disponible"
break
case"settings.import.retry_hint":e=y.t
break
case"settings.import.cancelled_hint":e=y.k
break
case"settings.import.cancelled_required_hint":e=y._
break
case"settings.import.added_repos":e="D\xe9p\xf4ts ajout\xe9s depuis cette sauvegarde"
break
case"settings.import.repo_warning":e=y.B
break
case"settings.import.next":e="Suivant"
break
case"settings.import.downloads_hint":e=y.cO
break
case"settings.import.use_fallback":e="Importer avec une autre Bible"
break
case"settings.import.fallback_title":e="Quelle Bible utiliser pour ces onglets ?"
break
case"settings.import.continue_anyway":e="Continuer quand m\xeame"
break
case"settings.import.importing":e="Importation de vos donn\xe9es\u2026"
break
case"settings.import.skipped":e=new A.c5b()
break
case"settings.import.close":e=o
break
case"settings.import.resume_title":e="Continuer l'importation ?"
break
case"settings.import.resume_message":e=y.L
break
case"settings.import.resume_continue":e=j
break
case"settings.import.resume_discard":e="Abandonner"
break
case"settings.home_widget.title":e="Widget d'\xe9cran d'accueil"
break
case"settings.home_widget.subtitle":e=y.bk
break
case"settings.home_widget.manual":e=y.ak
break
case"settings.update.check":e="Rechercher des mises \xe0 jour"
break
case"settings.update.subtitle":e=y.X
break
case"settings.app.version":e="Version"
break
case"onboarding.continue_without_fonts":e="Continuer sans polices"
break
case"onboarding.welcome.title":e="Bienvenue"
break
case"onboarding.welcome.subtitle":e=y.aj
break
case"onboarding.welcome.import_data":e="Restaurer une sauvegarde"
break
case"onboarding.welcome.import_no_bible":e=y.bC
break
case"onboarding.welcome.restore_drive":e="Restaurer depuis Google Drive"
break
case"onboarding.welcome.drive_empty":e=y.cE
break
case"onboarding.welcome.drive_reading":e="Lecture de Google Drive\u2026"
break
case"onboarding.welcome.drive_unauthorized":e=y.q
break
case"onboarding.appearance.title":break
case"onboarding.appearance.subtitle":e=y.bm
break
case"onboarding.download.title":e="T\xe9l\xe9charger des Bibles"
break
case"onboarding.download.subtitle":e=y.A
break
case"onboarding.download.next_hint":e="T\xe9l\xe9chargez au moins une Bible pour continuer"
break
case"onboarding.journey.title":e="Commencez votre\nparcours"
break
case"onboarding.journey.subtitle":e=y.g
break
case"onboarding.journey.version_label":e="Version de la Bible"
break
case"onboarding.journey.version_hint":e="S\xe9lectionnez une version"
break
case"onboarding.journey.books":e=w
break
case"onboarding.journey.book_label":e="Livre"
break
case"onboarding.journey.nav.back":e="RETOUR"
break
case"onboarding.journey.nav.next":e="SUIVANT"
break
case"onboarding.journey.book_hint":e="S\xe9lectionnez un livre"
break
case"onboarding.journey.book_loading":e="Chargement des livres..."
break
case"onboarding.journey.book_locked":e="S\xe9lectionnez d'abord une version"
break
case"onboarding.journey.chapter_label":e="Chapitre"
break
case"onboarding.journey.chapter_display":e=new A.c5c()
break
case"onboarding.journey.chapter_locked":e="S\xe9lectionnez d'abord un livre"
break
case"onboarding.journey.empty_title":e="Aucune Bible t\xe9l\xe9charg\xe9e"
break
case"onboarding.journey.empty_subtitle":e=y.E
break
case"onboarding.journey.begin_reading":e="COMMENCER LA LECTURE"
break
case"update.title":e="Mise \xe0 jour logicielle"
break
case"update.available":e=new A.c5d()
break
case"update.store_available":e="Mise \xe0 jour disponible"
break
case"update.store_message":e=y.l
break
case"update.open_store":e="Ouvrir Google Play"
break
case"update.downloading":e="T\xe9l\xe9chargement en cours..."
break
case"update.retrying":e="Connexion perdue..."
break
case"update.paused":e="T\xe9l\xe9chargement suspendu"
break
case"update.verifying":e="V\xe9rification de l'int\xe9grit\xe9..."
break
case"update.complete":e="T\xe9l\xe9chargement termin\xe9"
break
case"update.ready":e="Mise \xe0 jour pr\xeate"
break
case"update.failed":e="\xc9chec de la mise \xe0 jour"
break
case"update.checking":e="Recherche de mises \xe0 jour..."
break
case"update.install_now":e="Installer"
break
case"update.install_anyway":e="Installer quand m\xeame"
break
case"update.download_update":e="T\xe9l\xe9charger la mise \xe0 jour"
break
case"update.no_update_found":e=y.G
break
case"update.ready_to_install":e=y.x
break
case"update.error_msg":e=new A.c4D()
break
case"update.retry_after":e="Nouvelle tentative dans 5s..."
break
case"update.saved_at":e=new A.c4E()
break
case"update.pause_download":e="Pause"
break
case"update.delete_download":e=i
break
case"update.resume_download":e=j
break
case"update.deleting_file":e=h
break
case"update.partial_download":e="T\xe9l\xe9chargement partiel"
break
case"update.release_notes":e="Notes de version"
break
case"update.save_apk":e="Enregistrer l'APK"
break
case"update.save_apk_dialog_title":e="Enregistrer l'APK de mise \xe0 jour"
break
case"update.apk_saved":e="APK enregistr\xe9"
break
case"update.apk_save_failed":e=new A.c4F()
break
case"update.semantics_progress":e="Progression du t\xe9l\xe9chargement"
break
case"update.shell_ready":e=y.d9
break
case"update.restart":e="Red\xe9marrer"
break
case"update.semantics_percent":e=new A.c4G()
break
case"update.download_size":e=new A.c4H()
break
case"downloads.title":e=s
break
case"downloads.tabs.downloaded":e="T\xc9L\xc9CHARG\xc9ES"
break
case"downloads.tabs.discover":e="D\xc9COUVRIR"
break
case"downloads.downloaded.empty":e="Aucune Bible t\xe9l\xe9charg\xe9e trouv\xe9e."
break
case"downloads.discover.error":e=new A.c4I()
break
case"downloads.discover.all_downloaded":e=y.aP
break
case"downloads.discover.delete_confirm_title":e="Supprimer la version de la Bible ?"
break
case"downloads.discover.delete_confirm_message":e=new A.c4J()
break
case"downloads.discover.delete_failed":e=new A.c4K()
break
case"downloads.discover.last_version_error":e="Impossible de supprimer la derni\xe8re version de la Bible."
break
case"downloads.discover.deleting":e=h
break
case"downloads.discover.delete_waiting_index":e="En attente de la fin de l'indexation..."
break
case"downloads.discover.available":e="Bibles disponibles"
break
case"downloads.repos.title":e="D\xe9p\xf4ts"
break
case"downloads.repos.official":e="Officiel"
break
case"downloads.repos.hint":e=y.S
break
case"downloads.repos.add":e="Ajouter un d\xe9p\xf4t"
break
case"downloads.repos.url_label":e="URL du d\xe9p\xf4t"
break
case"downloads.repos.url_hint":e="https://\u2026 ou utilisateur/d\xe9p\xf4t"
break
case"downloads.repos.updated":e=new A.c4L()
break
case"downloads.repos.updated_today":e=new A.c4M()
break
case"downloads.repos.updated_yesterday":e=new A.c4O()
break
case"downloads.repos.updated_days_ago":e=new A.c4P()
break
case"downloads.repos.not_updated":e="Pas encore mis \xe0 jour"
break
case"downloads.repos.refresh_failed":e=y.u
break
case"downloads.repos.remove_title":e="Supprimer le d\xe9p\xf4t ?"
break
case"downloads.repos.remove_message":e=new A.c4Q()
break
case"downloads.downloading":e=new A.c4R()
break
case"common.back":e="Retour"
break
case"common.edit":e="Modifier"
break
case"common.app_title":e="Bible"
break
case"common.delete":e=i
break
case"common.cancel":e=p
break
case"common.save":e="Enregistrer"
break
case"common.add":e="Ajouter"
break
case"common.undo":e=p
break
case"common.redo":e="R\xe9tablir"
break
case"common.retry":e="R\xe9essayer"
break
case"common.reset":e="R\xe9initialiser"
break
case"common.apply":e="Appliquer"
break
case"common.loading":e="Chargement..."
break
case"common.done":e="Termin\xe9"
break
case"common.confirm":e="Confirmer"
break
case"common.refresh":e="Rafra\xeechir"
break
case"common.error":e="Erreur"
break
case"common.dismiss":e="Ignorer"
break
case"common.update":e="Mise \xe0 jour"
break
case"common.units.b":e="o"
break
case"common.units.kb":e="Ko"
break
case"common.units.mb":e="Mo"
break
case"common.units.gb":e="Go"
break
case"common.units.b_per_second":e="o/s"
break
case"common.units.kb_per_second":e="Ko/s"
break
case"common.units.mb_per_second":e="Mo/s"
break
case"common.units.gb_per_second":e="Go/s"
break
case"errors.titles.network":e="Connexion impossible"
break
case"errors.titles.server":e="Erreur serveur"
break
case"errors.titles.not_found":e="Introuvable"
break
case"errors.titles.database":e="Erreur base de donn\xe9es"
break
case"errors.titles.validation":e="Saisie invalide"
break
case"errors.titles.permission":e="Permission refus\xe9e"
break
case"errors.titles.storage":e="Stockage insuffisant"
break
case"errors.titles.integrity":e="V\xe9rification \xe9chou\xe9e"
break
case"errors.titles.unauthorized":e="Google Drive d\xe9connect\xe9"
break
case"errors.titles.sync_busy":e="Synchronisation en cours"
break
case"errors.titles.sync_storage_full":e="Google Drive est plein"
break
case"errors.titles.storage_crashed":e="Stockage arr\xeat\xe9"
break
case"errors.titles.storage_already_open":e="D\xe9j\xe0 ouverte"
break
case"errors.titles.unknown":e="Erreur inattendue"
break
case"errors.hints.network":e=y.bh
break
case"errors.hints.server_generic":e=y.d
break
case"errors.hints.server_with_code":e=new A.c4S()
break
case"errors.hints.storage_generic":e=y.j
break
case"errors.hints.storage_with_bytes":e=new A.c4T()
break
case"errors.hints.permission":e=y.a
break
case"errors.hints.unauthorized":e=y.V
break
case"errors.hints.sync_busy":e="R\xe9essayez dans une minute."
break
case"errors.hints.sync_storage_full":e=y.a_
break
case"errors.descriptions.network":e="Le serveur est injoignable."
break
case"errors.descriptions.server_generic":e="Le serveur a rencontr\xe9 un probl\xe8me."
break
case"errors.descriptions.server_with_code":e=new A.c4U()
break
case"errors.descriptions.not_found":e="La ressource demand\xe9e est introuvable."
break
case"errors.descriptions.database":e=y.aH
break
case"errors.descriptions.validation":e=y.i
break
case"errors.descriptions.storage_generic":e="Vous manquez d'espace de stockage."
break
case"errors.descriptions.storage_with_bytes":e=new A.c4V()
break
case"errors.descriptions.permission":e=y.z
break
case"errors.descriptions.integrity":e=y.Q
break
case"errors.descriptions.unauthorized":e=y.C
break
case"errors.descriptions.sync_busy":e=y.cx
break
case"errors.descriptions.sync_storage_full":e=y.s
break
case"errors.descriptions.storage_crashed":e="Rechargez l'application pour continuer."
break
case"errors.descriptions.storage_already_open":e=y.N
break
case"errors.descriptions.unknown":e=y.aN
break
case"rust.status.connecting":e="Connexion..."
break
case"rust.status.starting_download":e="D\xe9marrage du t\xe9l\xe9chargement..."
break
case"rust.status.extracting":e="Extraction..."
break
case"rust.status.waiting_import":e="En attente d'importation..."
break
case"rust.status.importing":e="Importation dans la base de donn\xe9es..."
break
case"rust.status.indexing":e="Indexation..."
break
case"rust.status.downloading_translations":e="T\xe9l\xe9chargement des traductions..."
break
case"rust.status.done":e="Termin\xe9"
break
case"rust.errors.download_failed":e=y.e
break
case"rust.errors.import_failed":e="\xc9chec de l'importation du fichier."
break
case"rust.errors.server_unavailable":e=y.T
break
case"rust.errors.insufficient_storage":e=y.H
break
case"search.filters.title":e="Filtres"
break
case"search.filters.hint":e="Rechercher la Parole..."
break
case"search.filters.tooltip":e="Filtres"
break
case"search.filters.ot":e=v
break
case"search.filters.nt":e=u
break
case"search.filters.books":e=w
break
case"search.filters.booksWithCount":e=new A.c4W()
break
case"search.empty_start.title":e="Commencez votre voyage"
break
case"search.empty_start.message":e=y.cL
break
case"search.empty_no_results.title":e="Aucun r\xe9sultat trouv\xe9"
break
case"search.empty_no_results.message":e=new A.c4X()
break
case"search.section_exact":e="CORRESPONDANCES EXACTES"
break
case"search.section_related":e="R\xc9SULTATS ASSOCI\xc9S"
break
case"search.verse_count":e=new A.c4Z(d)
break
case"search.rebuilding_queued":e="Reconstruction de l'index de recherche"
break
case"search.rebuilding":e=new A.c5_()
break
case"search.rebuild_failed":e=y.b
break
case"about.name":e="Bible"
break
case"about.made_by":e="R\xe9alis\xe9e par Tout est accompli"
break
case"about.verse":e=y.cn
break
case"about.verse_ref":e="1 Corinthiens 3:9"
break
case"about.connect":e="Connectez-vous avec nous"
break
case"about.version":e=new A.c50()
break
case"debug.title":e=q
break
case"debug.restart_title":e=g
break
case"debug.restart_subtitle":e=g
break
case"debug.reset_onboarding_title":e="R\xe9initialiser et aller \xe0 l'int\xe9gration"
break
case"debug.reset_onboarding_subtitle":e=y.aV
break
case"debug.wipe_data_title":e="Effacer toutes les donn\xe9es"
break
case"debug.wipe_data_subtitle":e=y.ae
break
case"debug.wipe_data_dialog_title":e="Effacer les donn\xe9es ?"
break
case"debug.wipe_data_dialog_message":e=y.n
break
case"debug.wipe_data_confirm":e="Effacer les donn\xe9es"
break
case"debug.wipe_data_success":e=y.r
break
case"debug.wipe_data_failed":e=new A.c51()
break
case"debug.test_screen_title":e="\xc9cran de test"
break
case"debug.test_screen_subtitle":e="Naviguer vers l'\xe9cran de test"
break
case"debug.font_test_title":e="Test de police"
break
case"debug.font_test_subtitle":e="Tester le rendu des polices"
break
case"init.extracting_fonts":e="Extraction des polices..."
break
case"init.loading_fonts":e="Chargement des polices..."
break
case"init.loading_locale":e="Chargement de vos param\xe8tres..."
break
case"init.loading_user_data":e="Chargement de vos notes et signets..."
break
case"init.no_internet":e="Pas de connexion internet. Veuillez vous connecter pour t\xe9l\xe9charger les polices requises."
break
case"init.connection_error":e="Erreur de connexion : \xe9chec de la r\xe9cup\xe9ration des polices. Veuillez v\xe9rifier votre connexion."
break
case"init.file_not_found":e=new A.c52()
break
case"init.preparing_library":e="Pr\xe9paration de votre biblioth\xe8que..."
break
case"init.reindexing_search":e="R\xe9indexation des bibles..."
break
case"init.cleaning_up":e="Nettoyage..."
break
case"init.unknown":e=new A.c53()
break
case"init.unsupported_browser_title":e=y.m
break
case"init.unsupported_browser_message":e=y.D
break
case"appearance.title":break
case"appearance.theme.title":e="Th\xe8me"
break
case"appearance.theme.system":e="Syst\xe8me"
break
case"appearance.theme.light":e="Clair"
break
case"appearance.theme.dark":e="Sombre"
break
case"appearance.theme.style":e="Style"
break
case"appearance.theme.classic":e="Classique"
break
case"appearance.theme.crayon":e="Crayon"
break
case"appearance.font.title":e="Police"
break
case"appearance.font.family":e="Police de caract\xe8res"
break
case"appearance.font.weight":e="\xc9paisseur de police"
break
case"appearance.font.size":e="Taille de police"
break
case"appearance.font.line_height":e="Hauteur de ligne"
break
case"appearance.font.more_fonts":e="Plus de polices"
break
case"appearance.language":e="Langue"
break
case"appearance.live_preview":e="APER\xc7U EN DIRECT"
break
case"appearance.languages.system":e="Syst\xe8me"
break
case"appearance.languages.english":e="Anglais"
break
case"appearance.languages.french":e="Fran\xe7ais"
break
case"appearance.weights.light":e="L\xe9ger"
break
case"appearance.weights.regular":e="Normal"
break
case"appearance.weights.medium":e="Moyen"
break
case"appearance.weights.bold":e="Gras"
break
case"appearance.notes":e=m
break
case"appearance.show_notes_inline":e="Afficher les notes en ligne"
break
case"appearance.show_notes_inline_description":e=y.M
break
case"daily_verse.title":e=r
break
case"daily_verse.version":e="Version"
break
case"daily_verse.unavailable":e=y.I
break
case"daily_verse.notification":e="Notification"
break
case"daily_verse.notification_time":e="Heure"
break
case"daily_verse.notification_hint":e=y.Z
break
case"daily_verse.notification_denied":e=y.Y
break
case"daily_verse.open_in_new_tab":e="Ouvrir dans un nouvel onglet"
break
case"daily_verse.open_in_new_tab_title":e=y.d6
break
case"daily_verse.open_in_new_tab_confirm":e="Ouvrir"
break
case"daily_verse.test_notification":e="Tester la notification"
break
case"daily_verse.test_notification_sent":e="Notification envoy\xe9e."
break
case"daily_verse.test_notification_no_verse":e="Pas encore de verset du jour \xe0 afficher."
break
case"sync.connect":e="Connecter Google Drive"
break
case"sync.connect_subtitle":e=y.cU
break
case"sync.connected":e="Connect\xe9"
break
case"sync.disconnect":e="D\xe9connecter"
break
case"sync.sync_now":e=f
break
case"sync.syncing":e="Synchronisation\u2026"
break
case"sync.never_synced":e="Pas encore synchronis\xe9"
break
case"sync.last_sync":e=new A.c54()
break
case"sync.last_error":e=new A.c55()
break
case"sync.due":e="Synchronisation \xe0 faire"
break
case"sync.due_action":e=f
break
case"sync.synced":e="Synchronis\xe9"
break
case"sync.synced_with_conflicts":e=new A.c56(d)
break
case"sync.resolve":e="R\xe9soudre"
break
case"sync.conflicts_count":e=new A.c57(d)
break
case"sync.what":e="Que synchroniser"
break
case"sync.bookmarks":e=n
break
case"sync.highlights":e=l
break
case"sync.notes":e=m
break
case"sync.tabs":e="Onglets ouverts"
break
case"sync.prefs":e="Versions de lecture"
break
case"sync.repos":e="D\xe9p\xf4ts de Bibles"
break
case"sync.interval":e="Synchroniser chaque"
break
case"sync.interval_on_open":e="V\xe9rifi\xe9 \xe0 l'ouverture de l'app"
break
case"sync.intervals.hour":e="Heure"
break
case"sync.intervals.six_hours":e="6 heures"
break
case"sync.intervals.day":e="Jour"
break
case"sync.intervals.week":e="Semaine"
break
case"sync.conflicts.title":e="Notes en conflit"
break
case"sync.conflicts.explanation":e=y.W
break
case"sync.conflicts.this_device":e="Cet appareil"
break
case"sync.conflicts.other_device":e="Autre appareil"
break
case"sync.conflicts.deleted":e="Supprim\xe9e"
break
case"sync.conflicts.keep_this":e="Garder cet appareil"
break
case"sync.conflicts.keep_other":e="Garder l'autre appareil"
break
case"sync.conflicts.merge":e="Fusionner"
break
case"sync.conflicts.keep_note":e="Garder la note"
break
case"sync.conflicts.delete":e=i
break
case"sync.conflicts.other_device_separator":e="\u2015\u2015\u2015 Autre appareil \u2015\u2015\u2015"
break
default:e=null
break}return e},
cSD(d){return new A.c5f(d)},
ay1:function ay1(d,e){var _=this
_.dx=d
_.to=_.ry=_.rx=_.RG=_.R8=_.p4=_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=$
_.a=e
_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=_.b=$},
c29:function c29(d,e){var _=this
_.r=d
_.Q=_.z=_.y=_.x=_.w=$
_.a=e
_.f=_.e=_.d=_.c=_.b=$},
c1M:function c1M(d,e){var _=this
_.c=d
_.d=$
_.a=e
_.b=$},
c1U:function c1U(d,e){var _=this
_.f=d
_.y=_.x=_.w=_.r=$
_.a=e
_.e=_.d=_.c=_.b=$},
c1x:function c1x(d,e){var _=this
_.e=d
_.w=_.r=_.f=$
_.a=e
_.d=_.c=_.b=$},
c20:function c20(d,e){var _=this
_.c=d
_.d=$
_.a=e
_.b=$},
c2s:function c2s(d,e){var _=this
_.y=d
_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=$
_.a=e
_.w=_.r=_.f=_.e=_.d=_.c=_.b=$},
c23:function c23(d,e){var _=this
_.f=d
_.y=_.x=_.w=_.r=$
_.a=e
_.e=_.d=_.c=_.b=$},
c2B:function c2B(){},
c1F:function c1F(d,e){var _=this
_.f=d
_.y=_.x=_.w=_.r=$
_.a=e
_.e=_.d=_.c=_.b=$},
c1z:function c1z(d,e){var _=this
_.c=d
_.d=$
_.a=e
_.b=$},
c1J:function c1J(d,e){var _=this
_.e=d
_.w=_.r=_.f=$
_.a=e
_.d=_.c=_.b=$},
c2k:function c2k(d,e){var _=this
_.d=d
_.f=_.e=$
_.a=e
_.c=_.b=$},
c2o:function c2o(d,e){var _=this
_.e=d
_.w=_.r=_.f=$
_.a=e
_.d=_.c=_.b=$},
c1p:function c1p(){},
c1C:function c1C(){},
c1O:function c1O(){},
c1r:function c1r(d,e){var _=this
_.f=d
_.y=_.x=_.w=_.r=$
_.a=e
_.e=_.d=_.c=_.b=$},
c1B:function c1B(){},
c2z:function c2z(d,e){var _=this
_.d=d
_.f=_.e=$
_.a=e
_.c=_.b=$},
c2i:function c2i(){},
c2b:function c2b(d,e){var _=this
_.c=d
_.d=$
_.a=e
_.b=$},
c2h:function c2h(){},
c27:function c27(d,e){var _=this
_.c=d
_.d=$
_.a=e
_.b=$},
c2d:function c2d(d,e){var _=this
_.f=d
_.y=_.x=_.w=_.r=$
_.a=e
_.e=_.d=_.c=_.b=$},
c1N:function c1N(){},
c1V:function c1V(){},
c1T:function c1T(){},
c1P:function c1P(){},
c1Q:function c1Q(d,e){var _=this
_.d=d
_.f=_.e=$
_.a=e
_.c=_.b=$},
c1w:function c1w(){},
c1v:function c1v(){},
c1y:function c1y(){},
c1X:function c1X(d,e){var _=this
_.d=d
_.f=_.e=$
_.a=e
_.c=_.b=$},
c2v:function c2v(){},
c2w:function c2w(){},
c2p:function c2p(){},
c2r:function c2r(d,e){var _=this
_.c=d
_.d=$
_.a=e
_.b=$},
c2u:function c2u(){},
c2t:function c2t(){},
c2x:function c2x(){},
c26:function c26(){},
c21:function c21(){},
c22:function c22(){},
c24:function c24(d,e){var _=this
_.c=d
_.d=$
_.a=e
_.b=$},
c1H:function c1H(){},
c1E:function c1E(){},
c1D:function c1D(){},
c1G:function c1G(){},
c1A:function c1A(){},
c1L:function c1L(){},
c1K:function c1K(){},
c1I:function c1I(){},
c2l:function c2l(){},
c2j:function c2j(){},
c2n:function c2n(){},
c2m:function c2m(){},
aPo:function aPo(){},
c1t:function c1t(){},
c1q:function c1q(){},
c1s:function c1s(){},
c1u:function c1u(){},
c2A:function c2A(){},
c2y:function c2y(){},
c2a:function c2a(){},
c28:function c28(){},
c2g:function c2g(){},
c2e:function c2e(){},
c2f:function c2f(){},
c2c:function c2c(){},
c1S:function c1S(){},
c1R:function c1R(){},
c1W:function c1W(){},
c1Y:function c1Y(d,e){var _=this
_.d=d
_.f=_.e=$
_.a=e
_.c=_.b=$},
c2q:function c2q(){},
c25:function c25(){},
c1Z:function c1Z(){},
c2_:function c2_(){},
c5f:function c5f(d){this.a=d},
c4A:function c4A(){},
c4B:function c4B(){},
c4C:function c4C(){},
c4N:function c4N(){},
c4Y:function c4Y(){},
c58:function c58(){},
c59:function c59(){},
c5a:function c5a(){},
c5b:function c5b(){},
c5c:function c5c(){},
c5d:function c5d(){},
c4D:function c4D(){},
c4E:function c4E(){},
c4F:function c4F(){},
c4G:function c4G(){},
c4H:function c4H(){},
c4I:function c4I(){},
c4J:function c4J(){},
c4K:function c4K(){},
c4L:function c4L(){},
c4M:function c4M(){},
c4O:function c4O(){},
c4P:function c4P(){},
c4Q:function c4Q(){},
c4R:function c4R(){},
c4S:function c4S(){},
c4T:function c4T(){},
c4U:function c4U(){},
c4V:function c4V(){},
c4W:function c4W(){},
c4X:function c4X(){},
c4Z:function c4Z(d){this.a=d},
c5_:function c5_(){},
c50:function c50(){},
c51:function c51(){},
c52:function c52(){},
c53:function c53(){},
c54:function c54(){},
c55:function c55(){},
c56:function c56(d){this.a=d},
c57:function c57(d){this.a=d},
aPp:function aPp(){}}
B=c[0]
C=c[2]
A=a.updateHolder(c[3],A)
A.ay1.prototype={
gt2(){return this.dx},
j(d,e){var w=this.dx.aaI(e)
return w==null?this.aMo(0,e):w},
gke(){var w=this.dy
return w===$?this.dy=this:w},
gff(){var w,v=this,u=v.fr
if(u===$){w=v.gke()
v.fr!==$&&B.ak()
u=v.fr=new A.c29(w,w)}return u},
gng(){var w,v=this,u=v.fx
if(u===$){w=v.gke()
v.fx!==$&&B.ak()
u=v.fx=new A.c1M(w,w)}return u},
gjw(){var w,v=this,u=v.fy
if(u===$){w=v.gke()
v.fy!==$&&B.ak()
u=v.fy=new A.c1U(w,w)}return u},
goq(){var w,v=this,u=v.go
if(u===$){w=v.gke()
v.go!==$&&B.ak()
u=v.go=new A.c1x(w,w)}return u},
gei(){var w,v=this,u=v.id
if(u===$){w=v.gke()
v.id!==$&&B.ak()
u=v.id=new A.c20(w,w)}return u},
geg(){var w,v=this,u=v.k1
if(u===$){w=v.gke()
v.k1!==$&&B.ak()
u=v.k1=new A.c2s(w,w)}return u},
giK(){var w,v=this,u=v.k2
if(u===$){w=v.gke()
v.k2!==$&&B.ak()
u=v.k2=new A.c23(w,w)}return u},
ge1(){var w=this,v=w.k3
if(v===$){w.gke()
w.k3!==$&&B.ak()
v=w.k3=new A.c2B()}return v},
gjs(){var w,v=this,u=v.k4
if(u===$){w=v.gke()
v.k4!==$&&B.ak()
u=v.k4=new A.c1F(w,w)}return u},
gey(){var w,v=this,u=v.ok
if(u===$){w=v.gke()
v.ok!==$&&B.ak()
u=v.ok=new A.c1z(w,w)}return u},
gf_(){var w,v=this,u=v.p1
if(u===$){w=v.gke()
v.p1!==$&&B.ak()
u=v.p1=new A.c1J(w,w)}return u},
grW(){var w,v=this,u=v.p2
if(u===$){w=v.gke()
v.p2!==$&&B.ak()
u=v.p2=new A.c2k(w,w)}return u},
giA(){var w,v=this,u=v.p3
if(u===$){w=v.gke()
v.p3!==$&&B.ak()
u=v.p3=new A.c2o(w,w)}return u},
gpe(){var w=this,v=w.p4
if(v===$){w.gke()
w.p4!==$&&B.ak()
v=w.p4=new A.c1p()}return v},
gmj(){var w=this,v=w.R8
if(v===$){w.gke()
w.R8!==$&&B.ak()
v=w.R8=new A.c1C()}return v},
grE(){var w=this,v=w.RG
if(v===$){w.gke()
w.RG!==$&&B.ak()
v=w.RG=new A.c1O()}return v},
gfR(){var w,v=this,u=v.rx
if(u===$){w=v.gke()
v.rx!==$&&B.ak()
u=v.rx=new A.c1r(w,w)}return u},
gmh(){var w=this,v=w.ry
if(v===$){w.gke()
w.ry!==$&&B.ak()
v=w.ry=new A.c1B()}return v},
gfb(){var w,v=this,u=v.to
if(u===$){w=v.gke()
v.to!==$&&B.ak()
u=v.to=new A.c2z(w,w)}return u}}
A.c29.prototype={
gh2(){var w=this.w
return w===$?this.w=new A.c2i():w},
grC(){var w,v=this.x
if(v===$){w=this.r
v=this.x=new A.c2b(w,w)}return v},
gVe(){var w=this.y
return w===$?this.y=new A.c2h():w},
gSE(){var w,v=this.z
if(v===$){w=this.r
v=this.z=new A.c27(w,w)}return v},
gkp(){var w,v=this.Q
if(v===$){w=this.r
v=this.Q=new A.c2d(w,w)}return v}}
A.c1M.prototype={
gnJ(){return"Aller vers un verset"},
gaxe(){return B.a(["1 Pierre 5:7","1pi 5 7","1p57"],x.h)},
gavA(){return"\xc9crivez pour aller \xe0 votre verset..."},
ga7q(){return"ALLER VERS"},
gt6(){var w=this.d
return w===$?this.d=new A.c1N():w}}
A.c1U.prototype={
gbY(){return"Biblioth\xe8que"},
gho(){var w=this.r
return w===$?this.r=new A.c1V():w},
grz(){var w=this.w
return w===$?this.w=new A.c1T():w},
glL(){var w=this.x
return w===$?this.x=new A.c1P():w},
gqA(){var w,v=this.y
if(v===$){w=this.f
v=this.y=new A.c1Q(w,w)}return v}}
A.c1x.prototype={
gqA(){var w=this.f
return w===$?this.f=new A.c1w():w},
gvv(){var w=this.r
return w===$?this.r=new A.c1v():w},
gGI(){var w=this.w
return w===$?this.w=new A.c1y():w}}
A.c20.prototype={
gfS(){var w,v=this.d
if(v===$){w=this.c
v=this.d=new A.c1X(w,w)}return v}}
A.c2s.prototype={
gbY(){return"Param\xe8tres"},
guA(){var w=this.z
return w===$?this.z=new A.c2v():w},
gXO(){var w=this.Q
return w===$?this.Q=new A.c2w():w},
gdA(){var w=this.as
return w===$?this.as=new A.c2p():w},
gwq(){var w,v=this.at
if(v===$){w=this.y
v=this.at=new A.c2r(w,w)}return v},
gku(){var w=this.ax
return w===$?this.ax=new A.c2u():w},
gUd(){var w=this.ay
return w===$?this.ay=new A.c2t():w},
ge1(){var w=this.ch
return w===$?this.ch=new A.c2x():w}}
A.c23.prototype={
gat8(){return"Continuer sans polices"},
gwp(){var w=this.r
return w===$?this.r=new A.c26():w},
gfR(){var w=this.w
return w===$?this.w=new A.c21():w},
ga5t(){var w=this.x
return w===$?this.x=new A.c22():w},
gnO(){var w,v=this.y
if(v===$){w=this.f
v=this.y=new A.c24(w,w)}return v}}
A.c2B.prototype={
gbY(){return"Mise \xe0 jour logicielle"},
arx(d){return"Mise \xe0 jour disponible ("+d+")"},
gacq(){return"Mise \xe0 jour disponible"},
gacr(){return y.l},
gaAi(){return"Ouvrir Google Play"},
gavd(){return"T\xe9l\xe9chargement en cours..."},
gaC2(){return"Connexion perdue..."},
gaAz(){return"T\xe9l\xe9chargement suspendu"},
ga9S(){return"V\xe9rification de l'int\xe9grit\xe9..."},
gEh(){return"T\xe9l\xe9chargement termin\xe9"},
gaB6(){return"Mise \xe0 jour pr\xeate"},
ga5Q(){return"\xc9chec de la mise \xe0 jour"},
ga43(){return"Recherche de mises \xe0 jour..."},
ga77(){return"Installer"},
gaxJ(){return"Installer quand m\xeame"},
gavc(){return"T\xe9l\xe9charger la mise \xe0 jour"},
gazF(){return y.G},
gaB7(){return y.x},
gaC0(){return"Nouvelle tentative dans 5s..."},
aaZ(d){return"T\xe9l\xe9charg\xe9 \xe0 "+d+"%"},
gaAy(){return"Pause"},
gKo(){return"Supprimer"},
ga9l(){return"Continuer"},
gauE(){return"Suppression..."},
gaAx(){return"T\xe9l\xe9chargement partiel"},
gaBo(){return"Notes de version"},
gaaX(){return"Enregistrer l'APK"},
gaaY(){return"Enregistrer l'APK de mise \xe0 jour"},
gar9(){return"APK enregistr\xe9"},
ar8(d){return"Impossible d'enregistrer l'APK : "+d},
gabg(){return"Progression du t\xe9l\xe9chargement"},
gabz(){return y.d9},
gaBP(){return"Red\xe9marrer"},
abf(d){return""+d+" pour cent"},
avb(d,e){return d+" Mo / "+e+" Mo"}}
A.c1F.prototype={
gbY(){return"G\xe9rer les Bibles"},
gho(){var w=this.r
return w===$?this.r=new A.c1H():w},
gKx(){var w=this.w
return w===$?this.w=new A.c1E():w},
gtP(){var w=this.x
return w===$?this.x=new A.c1D():w},
gmz(){var w=this.y
return w===$?this.y=new A.c1G():w},
avf(d){return"T\xe9l\xe9chargement ("+d+"%)"}}
A.c1z.prototype={
gAm(){return"Retour"},
gdU(){return"Modifier"},
garb(){return"Bible"},
gr1(){return"Supprimer"},
gkC(){return"Annuler"},
gGu(){return"Enregistrer"},
gj8(d){return"Ajouter"},
gML(){return"Annuler"},
gFN(){return"R\xe9tablir"},
grV(){return"R\xe9essayer"},
gFV(){return"R\xe9initialiser"},
gayW(){return"Chargement..."},
gvx(){return"Termin\xe9"},
gasV(){return"Confirmer"},
gwc(){return"Rafra\xeechir"},
ge1(){return"Mise \xe0 jour"},
gur(){var w=this.d
return w===$?this.d=new A.c1A():w}}
A.c1J.prototype={
gnc(){var w=this.f
return w===$?this.f=new A.c1L():w},
gvP(){var w=this.r
return w===$?this.r=new A.c1K():w},
gml(){var w=this.w
return w===$?this.w=new A.c1I():w}}
A.c2k.prototype={
gb9(){var w=this.e
return w===$?this.e=new A.c2l():w},
gf_(){var w=this.f
return w===$?this.f=new A.c2j():w}}
A.c2o.prototype={
gpt(){var w=this.f
return w===$?this.f=new A.c2n():w},
ga5B(){var w=this.r
return w===$?this.r=new A.c2m():w},
ga5A(){var w=this.w
return w===$?this.w=new A.aPo():w},
gXg(){return"CORRESPONDANCES EXACTES"},
gXh(){return"R\xc9SULTATS ASSOCI\xc9S"},
aD8(d,e){var w=B.qK("fr")
return w.$3$one$other(e,d+" verset",d+" versets")},
gaBa(){return"Reconstruction de l'index de recherche"},
aB9(d,e){return"Reconstruction de l'index de recherche ("+d+" sur "+e+")"},
gaB8(){return y.b}}
A.c1p.prototype={
gd0(){return"Bible"},
gaz3(){return"R\xe9alis\xe9e par Tout est accompli"},
gaD7(){return y.cn},
gaDa(){return"1 Corinthiens 3:9"},
gAB(){return"Connectez-vous avec nous"},
aDc(d){return"Version "+d}}
A.c1C.prototype={
gbY(){return"Menu de d\xe9bogage"},
gaBR(){return"Red\xe9marrer l'application"},
gaBQ(){return"Red\xe9marrer l'application"},
gaBM(){return"R\xe9initialiser et aller \xe0 l'int\xe9gration"},
gaBL(){return y.aV},
gaDy(){return"Effacer toutes les donn\xe9es"},
gaDw(){return y.ae},
gaDu(){return"Effacer les donn\xe9es ?"},
gaDt(){return y.n},
gaDs(){return"Effacer les donn\xe9es"},
gaDx(){return y.r},
aDv(d){return"\xc9chec de l'effacement : "+B.y(d)},
gaCh(){return"\xc9cran de test"},
gaCg(){return"Naviguer vers l'\xe9cran de test"},
gawr(){return"Test de police"},
gawq(){return"Tester le rendu des polices"}}
A.c1O.prototype={
gavS(){return"Extraction des polices..."},
gayX(){return"Chargement des polices..."},
gayY(){return"Chargement de vos param\xe8tres..."},
gayZ(){return"Chargement de vos notes et signets..."},
ga8J(){return"Pr\xe9paration de votre biblioth\xe8que..."},
gaBm(){return"R\xe9indexation des bibles..."},
gasq(){return"Nettoyage..."},
gaCJ(){return y.m},
gaCI(){return y.D}}
A.c1r.prototype={
gbY(){return"Apparence"},
guo(){var w=this.r
return w===$?this.r=new A.c1t():w},
gF2(){var w=this.w
return w===$?this.w=new A.c1q():w},
gayE(){return"Langue"},
gayV(){return"APER\xc7U EN DIRECT"},
gUx(){var w=this.x
return w===$?this.x=new A.c1s():w},
gN_(){var w=this.y
return w===$?this.y=new A.c1u():w},
gabE(){return"Afficher les notes en ligne"},
gabF(){return y.M}}
A.c1B.prototype={
gbY(){return"Verset du jour"},
gaDb(){return"Version"},
gG3(){return y.I},
gazL(){return"Notification"},
gazO(){return"Heure"},
gazN(){return y.Z},
gazM(){return y.Y},
gaAf(){return"Ouvrir dans un nouvel onglet"},
gaAh(){return y.d6},
gaAg(){return"Ouvrir"}}
A.c2z.prototype={
gAB(){return"Connecter Google Drive"},
gasW(){return y.cU},
gasX(){return"Connect\xe9"},
gav0(){return"D\xe9connecter"},
gadH(){return"Synchroniser"},
gadK(){return"Synchronisation\u2026"},
gazx(){return"Pas encore synchronis\xe9"},
ayJ(d){return"Derni\xe8re synchronisation : "+d},
ayH(d){return"La derni\xe8re synchronisation a \xe9chou\xe9 : "+d},
gavq(){return"Synchronisation \xe0 faire"},
gavr(){return"Synchroniser"},
gadI(){return"Synchronis\xe9"},
adJ(d){var w=B.qK("fr"),v="Synchronis\xe9 \xb7 "+d
return w.$3$one$other(d,v+" note en conflit",v+" notes en conflit")},
ga9g(){return"R\xe9soudre"},
a4o(d){var w=B.qK("fr"),v=""+d
return w.$3$one$other(d,v+" note en conflit",v+" notes en conflit")},
gaDp(){return"Que synchroniser"},
goq(){return"Signets"},
gms(){return"Surlignages"},
gei(){return"Notes"},
gho(){return"Onglets ouverts"},
gaAO(){return"Versions de lecture"},
gmz(){return"D\xe9p\xf4ts de Bibles"},
gaxS(){return"Synchroniser chaque"},
gaxT(){return"V\xe9rifi\xe9 \xe0 l'ouverture de l'app"},
gLp(){var w=this.e
return w===$?this.e=new A.c2A():w},
gxS(){var w=this.f
return w===$?this.f=new A.c2y():w}}
A.c2i.prototype={
gdA(){return"Copier"},
gata(){return"Versets copi\xe9s dans le presse-papiers"},
gatX(){return"Impossible de copier ces versets"},
gazK(){return"Note"},
garL(){return"Signet"},
gasL(){return"Comparer"}}
A.c2b.prototype={
gSp(){return"Surligner : choisir une couleur"},
gaCB(){return"Couleurs de surlignage"},
gJL(d){return"Effacer le surlignage"},
glL(){var w=this.d
return w===$?this.d=new A.c2a():w}}
A.c2h.prototype={
ga4i(){return"Fermer la lecture parall\xe8le"},
gaBO(){return"Redimensionner les deux volets"}}
A.c27.prototype={
gbY(){return"Choisissez une version \xe0 comparer"},
gazD(){return"Aucun catalogue"},
goW(){var w=this.d
return w===$?this.d=new A.c28():w}}
A.c2d.prototype={
gE3(){return"Livres"},
gLq(){return"Intro"},
gazU(){return"Ancien Testament"},
gazz(){return"Nouveau Testament"},
gpN(){var w=this.r
return w===$?this.r=new A.c2g():w},
gBE(){var w=this.w
return w===$?this.w=new A.c2e():w},
gho(){var w=this.x
return w===$?this.x=new A.c2f():w},
gTt(){var w=this.y
return w===$?this.y=new A.c2c():w}}
A.c1N.prototype={
gdX(){return"Scanner une r\xe9f\xe9rence"},
gnJ(){return y.ag},
gasd(){return"Prendre une photo"},
gazH(){return y.R},
gaae(){return"Choisir une image"},
gayI(){return"Derni\xe8re image"},
gauy(){return"Supprimer cette image"},
garz(){return"Revenir \xe0 la cam\xe9ra"},
gawa(){return"Flash"},
gce(){return"Fermer"},
gaAG(){return y.K},
gaAE(){return"Autoriser la cam\xe9ra"},
gaAF(){return"Ouvrir les param\xe8tres"},
gas6(){return"La cam\xe9ra n'a pas pu d\xe9marrer"},
gaB5(){return"Cette image n'a pas pu \xeatre lue"}}
A.c1V.prototype={
goq(){return"Signets"},
gei(){return"Notes"},
gms(){return"Surlignages"}}
A.c1T.prototype={
gnx(){return"Livre"},
ga3x(){return"Tous les livres"},
arN(d){return""+d+" livres"},
gazE(){return"Aucun r\xe9sultat pour ces filtres"},
gJL(d){return"Effacer les filtres"}}
A.c1P.prototype={
garO(){return"Marron"},
gGa(){return"Jaune"},
gpS(){return"Vert"},
gqi(){return"Bleu"},
gFJ(){return"Violet"},
gFF(){return"Orange"},
gyP(){return"Rouge"},
gaaM(){return"Gris"}}
A.c1Q.prototype={
gei(){var w=this.e
return w===$?this.e=new A.c1S():w},
gms(){var w=this.f
return w===$?this.f=new A.c1R():w}}
A.c1w.prototype={
gbY(){return"Aucun signet pour le moment"},
ghN(){return y.O}}
A.c1v.prototype={
gd0(){return"Nom"}}
A.c1y.prototype={
gaqS(){return"Ajouter un signet ici"},
gazs(){return"D\xe9placer le signet existant ici"},
azt(d){return'Signet "'+d+'" d\xe9plac\xe9'},
gdJ(){return"Couleur du signet"}}
A.c1X.prototype={
gazy(){return"Nouveau document"},
gauz(){return"Supprimer la note"},
gBQ(){return"Commencez \xe0 \xe9crire\u2026"},
gvv(){var w=this.e
return w===$?this.e=new A.c1W():w},
gh2(){var w,v=this.f
if(v===$){w=this.d
v=this.f=new A.c1Y(w,w)}return v}}
A.c2v.prototype={
gfR(){return"Apparence"},
gMm(){return"Lecture"},
ge0(){return"Donn\xe9es et sauvegarde"},
gfb(){return"Synchronisation Google Drive"},
gpe(){return"\xc0 propos"},
gdA(){return"Copie"},
gmh(){return"Verset du jour"}}
A.c2w.prototype={
gfR(){return"Th\xe8me, langue, police et taille du texte"},
gMm(){return"Notes, format de copie et verset du jour"},
ge0(){return y.J},
gfb(){return y.aY},
gpe(){return"Mises \xe0 jour, version et informations"}}
A.c2p.prototype={
gaxc(){return"Titres"},
gaws(){return"Notes de bas de page"},
gaD9(){return"Num\xe9ros de verset"},
garD(){return"Avant"},
gaqW(){return"Apr\xe8s"},
gayN(){return"Ajouter un saut de ligne"},
gaaQ(){return"Au commencement"},
gaaS(){return"Au commencement, Dieu cr\xe9a"},
gaaR(){return"Une note"}}
A.c2r.prototype={
gbY(){return"Exporter les donn\xe9es"},
ghN(){return y.U},
gauL(){return"Sauvegarder les donn\xe9es export\xe9es"},
gH_(){return"Donn\xe9es export\xe9es avec succ\xe8s !"},
avT(d){return"\xc9chec de l'exportation : "+d},
gazI(){return"Vos donn\xe9es n'ont pas \xe9t\xe9 sauvegard\xe9es."},
garC(){var w=this.d
return w===$?this.d=new A.c2q():w}}
A.c2u.prototype={
gbY(){return"Importer des donn\xe9es"},
ghN(){return y.f},
gazn(){return"Que faire de vos donn\xe9es ?"},
gazm(){return"Remplacer mes donn\xe9es"},
gaBD(){return y.v},
gazl(){return"Fusionner avec mes donn\xe9es"},
gazk(){return y.y},
gH_(){return"Donn\xe9es import\xe9es avec succ\xe8s !"},
O2(d,e){return"\xc9tape "+d+"/"+e},
gaBI(){return"Utilis\xe9es dans vos onglets"},
ga8u(){return"Autres Bibles"},
gabb(){return"Tout s\xe9lectionner"},
gauI(){return"Tout d\xe9s\xe9lectionner"},
gaxK(){return"Install\xe9e"},
gaDr(){return"Sera t\xe9l\xe9charg\xe9e"},
gG3(){return"Non disponible"},
gaC1(){return y.t},
gasb(){return y.k},
gasc(){return y._},
gaqT(){return"D\xe9p\xf4ts ajout\xe9s depuis cette sauvegarde"},
gaBF(){return y.B},
gf9(){return"Suivant"},
gavh(){return y.cO},
gaD5(){return"Importer avec une autre Bible"},
gavV(){return"Quelle Bible utiliser pour ces onglets ?"},
ga4u(){return"Continuer quand m\xeame"},
gLg(){return"Importation de vos donn\xe9es\u2026"},
abL(d){return"Non import\xe9es : "+d},
gce(){return"Fermer"},
gaC_(){return"Continuer l'importation ?"},
gaBZ(){return y.L},
gaBX(){return"Continuer"},
gaBY(){return"Abandonner"}}
A.c2t.prototype={
gbY(){return"Widget d'\xe9cran d'accueil"},
ghN(){return y.bk},
gaz6(){return y.ak}}
A.c2x.prototype={
gSu(){return"Rechercher des mises \xe0 jour"},
ghN(){return y.X}}
A.c26.prototype={
gbY(){return"Bienvenue"},
ghN(){return y.aj},
gaxr(){return"Restaurer une sauvegarde"},
gaxs(){return y.bC},
gaBW(){return"Restaurer depuis Google Drive"},
gavn(){return y.cE},
gavo(){return"Lecture de Google Drive\u2026"},
gavp(){return y.q}}
A.c21.prototype={
gbY(){return"Apparence"},
ghN(){return y.bm}}
A.c22.prototype={
gbY(){return"T\xe9l\xe9charger des Bibles"},
ghN(){return y.A}}
A.c24.prototype={
gbY(){return"Commencez votre\nparcours"},
ghN(){return y.g},
gaDe(){return"Version de la Bible"},
gaDd(){return"S\xe9lectionnez une version"},
garJ(){return"Livre"},
ga7S(){var w=this.d
return w===$?this.d=new A.c25():w},
garI(){return"S\xe9lectionnez un livre"},
garK(){return"S\xe9lectionnez d'abord une version"},
gasi(){return"Chapitre"},
ash(d){return"Chapitre "+d},
gavB(){return"Aucune Bible t\xe9l\xe9charg\xe9e"},
gavz(){return y.E},
garG(){return"COMMENCER LA LECTURE"}}
A.c1H.prototype={
gKx(){return"T\xc9L\xc9CHARG\xc9ES"},
gtP(){return"D\xc9COUVRIR"}}
A.c1E.prototype={
gqA(){return"Aucune Bible t\xe9l\xe9charg\xe9e trouv\xe9e."}}
A.c1D.prototype={
gar1(){return y.aP},
gauw(){return"Supprimer la version de la Bible ?"},
auv(d){return'\xcates-vous s\xfbr de vouloir supprimer "'+d+y.F},
gauD(){return"Suppression..."},
gauB(){return"En attente de la fin de l'indexation..."},
garw(){return"Bibles disponibles"}}
A.c1G.prototype={
gbY(){return"D\xe9p\xf4ts"},
gazS(){return"Officiel"},
gnJ(){return y.S},
gj8(d){return"Ajouter un d\xe9p\xf4t"},
gaD3(){return"URL du d\xe9p\xf4t"},
gaD2(){return"https://\u2026 ou utilisateur/d\xe9p\xf4t"},
aCX(d){return"Mis \xe0 jour le "+d},
aCZ(d){return"Mis \xe0 jour aujourd'hui \xe0 "+d},
aD_(d){return"Mis \xe0 jour hier \xe0 "+d},
aCY(d){return"Mis \xe0 jour il y a "+d+" jours"},
gazJ(){return"Pas encore mis \xe0 jour"},
gaBh(){return y.u},
gaBx(){return"Supprimer le d\xe9p\xf4t ?"},
aBw(d){return"Supprimer "+d+y.o}}
A.c1A.prototype={
goo(){return"o"},
gayy(){return"Ko"},
ga7H(){return"Mo"},
ga3M(){return"o/s"},
gayz(){return"Ko/s"},
gazg(){return"Mo/s"},
gaaf(){return"Go/s"}}
A.c1L.prototype={
gyx(){return"Connexion impossible"},
gabh(){return"Erreur serveur"},
gLQ(){return"Introuvable"},
gKg(){return"Erreur base de donn\xe9es"},
gMV(){return"Saisie invalide"},
gyH(){return"Permission refus\xe9e"},
gacp(){return"Stockage insuffisant"},
gFg(){return"V\xe9rification \xe9chou\xe9e"},
gz2(){return"Google Drive d\xe9connect\xe9"},
gwT(){return"Synchronisation en cours"},
gwU(){return"Google Drive est plein"},
gGY(){return"Stockage arr\xeat\xe9"},
gGX(){return"D\xe9j\xe0 ouverte"},
gG4(){return"Erreur inattendue"}}
A.c1K.prototype={
gyx(){return y.bh},
gGz(){return y.d},
GA(d){return"Le serveur a renvoy\xe9 "+d+". R\xe9essayez plus tard."},
gGZ(){return y.j},
gyH(){return y.a},
gz2(){return y.V},
gwT(){return"R\xe9essayez dans une minute."},
gwU(){return y.a_}}
A.c1I.prototype={
gyx(){return"Le serveur est injoignable."},
gGz(){return"Le serveur a rencontr\xe9 un probl\xe8me."},
GA(d){return y.p+d+")."},
gLQ(){return"La ressource demand\xe9e est introuvable."},
gKg(){return y.aH},
gMV(){return y.i},
gGZ(){return"Vous manquez d'espace de stockage."},
gyH(){return y.z},
gFg(){return y.Q},
gz2(){return y.C},
gwT(){return y.cx},
gwU(){return y.s},
gGY(){return"Rechargez l'application pour continuer."},
gGX(){return y.N},
gG4(){return y.aN}}
A.c2l.prototype={
gaci(){return"D\xe9marrage du t\xe9l\xe9chargement..."},
gavR(){return"Extraction..."},
gaDl(){return"En attente d'importation..."},
gLg(){return"Importation dans la base de donn\xe9es..."},
gaxx(){return"Indexation..."},
gavg(){return"T\xe9l\xe9chargement des traductions..."},
gvx(){return"Termin\xe9"}}
A.c2j.prototype={
gava(){return y.e},
gabi(){return y.T},
gaxN(){return y.H}}
A.c2n.prototype={
gnJ(){return"Rechercher la Parole..."},
gpN(){return"Filtres"},
gM4(){return"Ancien Testament"},
gLS(){return"Nouveau Testament"},
gE3(){return"Livres"},
arM(d){return""+d+" Livres"}}
A.c2m.prototype={
gbY(){return"Commencez votre voyage"},
gbV(){return y.cL}}
A.aPo.prototype={
gbY(){return"Aucun r\xe9sultat trouv\xe9"},
UH(d){return y.bN+B.y(d)+y.w}}
A.c1t.prototype={
gbY(){return"Th\xe8me"},
gHb(){return"Syst\xe8me"},
gLB(){return"Clair"},
gaue(){return"Sombre"},
gtc(){return"Style"},
gasp(){return"Classique"},
gau0(){return"Crayon"}}
A.c1q.prototype={
gvA(){return"Police de caract\xe8res"},
gaDo(){return"\xc9paisseur de police"},
gD(){return"Taille de police"},
gayO(){return"Hauteur de ligne"},
gazp(){return"Plus de polices"}}
A.c1s.prototype={
gHb(){return"Syst\xe8me"},
gavG(){return"Anglais"},
gawC(){return"Fran\xe7ais"}}
A.c1u.prototype={
gLB(){return"L\xe9ger"},
gaBl(){return"Normal"},
gazh(){return"Moyen"},
gJD(){return"Gras"}}
A.c2A.prototype={
gaxk(){return"Heure"},
gabH(){return"6 heures"},
gauf(){return"Jour"},
gaDn(){return"Semaine"}}
A.c2y.prototype={
gbY(){return"Notes en conflit"},
gavO(){return y.W},
gaCj(){return"Cet appareil"},
gaAj(){return"Autre appareil"},
gauC(){return"Supprim\xe9e"},
gayD(){return"Garder cet appareil"},
gayC(){return"Garder l'autre appareil"},
gazj(){return"Fusionner"},
gayB(){return"Garder la note"},
gr1(){return"Supprimer"},
gaAk(){return"\u2015\u2015\u2015 Autre appareil \u2015\u2015\u2015"}}
A.c2a.prototype={
gGa(){return"Jaune"},
gpS(){return"Vert"},
ga8E(){return"Rose"},
gqi(){return"Bleu"},
gFF(){return"Orange"},
gFJ(){return"Violet"}}
A.c28.prototype={
abc(d){return""+d+" s\xe9lectionn\xe9(s)"}}
A.c2g.prototype={
giA(){return"Rechercher"},
gazo(){return"Plus"}}
A.c2e.prototype={
gfR(){return"Apparence"},
geg(){return"Param\xe8tres"},
gaz5(){return"G\xe9rer les Bibles"},
gmh(){return"Verset du jour"}}
A.c2f.prototype={
gasC(){return"Fermer l'onglet"},
asB(d){return y.b_+d+'" ?'},
gasA(){return"Fermer"}}
A.c2c.prototype={
gbY(){return"Quitter l'application ?"},
gbV(){return y.bP},
gavL(){return"Quitter"}}
A.c1S.prototype={
gbY(){return"Aucune note pour le moment"},
ghN(){return y.bd}}
A.c1R.prototype={
gbY(){return"Aucun surlignage pour le moment"},
ghN(){return y.c5}}
A.c1W.prototype={
gauA(){return"Supprimer la note ?"},
gaux(){return y.h},
gav_(){return"Ignorer les modifications ?"},
gauZ(){return y.P},
gauY(){return"Ignorer"}}
A.c1Y.prototype={
gdw(){return"Texte"},
gaAt(){return"Paragraphe"},
gar_(){return"Aligner"},
gaCi(){return"STYLE DE TEXTE"},
gaAv(){return"PARAGRAPHE"},
gar0(){return"ALIGNEMENT ET RETRAIT"},
gkK(){var w=this.e
return w===$?this.e=new A.c1Z():w},
gpN(){var w=this.f
return w===$?this.f=new A.c2_():w}}
A.c2q.prototype={
gbY(){return"Sauvegarder vos donn\xe9es d'abord ?"},
gJC(){return y.c},
gGu(){return"Sauvegarder"}}
A.c25.prototype={
gAm(){return"RETOUR"},
gf9(){return"SUIVANT"}}
A.c1Z.prototype={
gMK(){return"Soulign\xe9"},
gacs(){return"Barr\xe9"},
gasD(){return"Code"},
gadE(){return"Exposant"},
gact(){return"Indice"},
gawJ(){return"H1"},
gawK(){return"H2"},
gawL(){return"H3"},
gas1(){return"Liste \xe0 puces"},
gazR(){return"Liste num\xe9rot\xe9e"},
gasm(){return"Liste de contr\xf4le"},
gaB2(){return"Citation"},
gasG(){return"Bloc de code"},
gmu(){return"Gauche"},
gbK(){return"Centrer"},
gaC4(){return"Droite"},
gayx(){return"Justifier"},
gaC8(){return"RTL (Droite \xe0 gauche)"},
gaxv(){return"Augmenter le retrait"},
gaxu(){return"Diminuer le retrait"}}
A.c2_.prototype={
gJD(){return"Gras"},
gayu(){return"Italique"},
gMK(){return"Soulign\xe9"}}
A.aPp.prototype={}
var z=a.updateTypes(["i({query!D})"])
A.c5f.prototype={
$1(d){return A.cSA(this.a,d)},
$S:166}
A.c4A.prototype={
$1$error(d){return"Erreur : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c4B.prototype={
$1$count(d){return B.y(d)+" s\xe9lectionn\xe9(s)"},
$C:"$1$count",
$R:0,
$D(){return{count:C.G}},
$S:79}
A.c4C.prototype={
$1$label(d){return y.b_+B.y(d)+'" ?'},
$C:"$1$label",
$R:0,
$D(){return{label:C.G}},
$S:160}
A.c4N.prototype={
$1$count(d){return B.y(d)+" livres"},
$C:"$1$count",
$R:0,
$D(){return{count:C.G}},
$S:79}
A.c4Y.prototype={
$1$label(d){return'Signet "'+B.y(d)+'" d\xe9plac\xe9'},
$C:"$1$label",
$R:0,
$D(){return{label:C.G}},
$S:160}
A.c58.prototype={
$1$error(d){return"\xc9chec de l'exportation : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c59.prototype={
$1$error(d){return"L'importation a \xe9chou\xe9 : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c5a.prototype={
$2$number$total(d,e){return"\xc9tape "+B.y(d)+"/"+B.y(e)},
$C:"$2$number$total",
$R:0,
$D(){return{number:C.G,total:C.G}},
$S:263}
A.c5b.prototype={
$1$names(d){return"Non import\xe9es : "+B.y(d)},
$C:"$1$names",
$R:0,
$D(){return{names:C.G}},
$S:355}
A.c5c.prototype={
$1$chapter(d){return"Chapitre "+B.y(d)},
$C:"$1$chapter",
$R:0,
$D(){return{chapter:C.G}},
$S:447}
A.c5d.prototype={
$1$version(d){return"Mise \xe0 jour disponible ("+B.y(d)+")"},
$C:"$1$version",
$R:0,
$D(){return{version:C.G}},
$S:156}
A.c4D.prototype={
$1$error(d){return"Erreur : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c4E.prototype={
$1$percent(d){return"T\xe9l\xe9charg\xe9 \xe0 "+B.y(d)+"%"},
$C:"$1$percent",
$R:0,
$D(){return{percent:C.G}},
$S:108}
A.c4F.prototype={
$1$error(d){return"Impossible d'enregistrer l'APK : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c4G.prototype={
$1$percent(d){return B.y(d)+" pour cent"},
$C:"$1$percent",
$R:0,
$D(){return{percent:C.G}},
$S:108}
A.c4H.prototype={
$2$received$total(d,e){return B.y(d)+" Mo / "+B.y(e)+" Mo"},
$C:"$2$received$total",
$R:0,
$D(){return{received:C.G,total:C.G}},
$S:264}
A.c4I.prototype={
$1$error(d){return"Impossible de charger les Bibles : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c4J.prototype={
$1$name(d){return'\xcates-vous s\xfbr de vouloir supprimer "'+B.y(d)+y.F},
$C:"$1$name",
$R:0,
$D(){return{name:C.G}},
$S:153}
A.c4K.prototype={
$1$error(d){return"\xc9chec de la suppression de la Bible : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c4L.prototype={
$1$date(d){return"Mis \xe0 jour le "+B.y(d)},
$C:"$1$date",
$R:0,
$D(){return{date:C.G}},
$S:266}
A.c4M.prototype={
$1$time(d){return"Mis \xe0 jour aujourd'hui \xe0 "+B.y(d)},
$C:"$1$time",
$R:0,
$D(){return{time:C.G}},
$S:93}
A.c4O.prototype={
$1$time(d){return"Mis \xe0 jour hier \xe0 "+B.y(d)},
$C:"$1$time",
$R:0,
$D(){return{time:C.G}},
$S:93}
A.c4P.prototype={
$1$count(d){return"Mis \xe0 jour il y a "+B.y(d)+" jours"},
$C:"$1$count",
$R:0,
$D(){return{count:C.G}},
$S:79}
A.c4Q.prototype={
$1$url(d){return"Supprimer "+B.y(d)+y.o},
$C:"$1$url",
$R:0,
$D(){return{url:C.G}},
$S:268}
A.c4R.prototype={
$1$percent(d){return"T\xe9l\xe9chargement ("+B.y(d)+"%)"},
$C:"$1$percent",
$R:0,
$D(){return{percent:C.G}},
$S:108}
A.c4S.prototype={
$1$code(d){return"Le serveur a renvoy\xe9 "+B.y(d)+". R\xe9essayez plus tard."},
$C:"$1$code",
$R:0,
$D(){return{code:C.G}},
$S:159}
A.c4T.prototype={
$1$mb(d){return"Lib\xe9rez au moins "+B.y(d)+" Mo de stockage."},
$C:"$1$mb",
$R:0,
$D(){return{mb:C.G}},
$S:130}
A.c4U.prototype={
$1$code(d){return y.p+B.y(d)+")."},
$C:"$1$code",
$R:0,
$D(){return{code:C.G}},
$S:159}
A.c4V.prototype={
$1$mb(d){return"Vous avez besoin de "+B.y(d)+" Mo d'espace suppl\xe9mentaire pour t\xe9l\xe9charger cette Bible."},
$C:"$1$mb",
$R:0,
$D(){return{mb:C.G}},
$S:130}
A.c4W.prototype={
$1$count(d){return B.y(d)+" Livres"},
$C:"$1$count",
$R:0,
$D(){return{count:C.G}},
$S:79}
A.c4X.prototype={
$1$query(d){return y.bN+B.y(d)+y.w},
$C:"$1$query",
$R:0,
$D(){return{query:C.G}},
$S:255}
A.c4Z.prototype={
$2$count$n(d,e){var w
this.a.gke()
w=B.qK("fr")
return w.$3$one$other(e,B.y(d)+" verset",B.y(d)+" versets")},
$C:"$2$count$n",
$R:0,
$D(){return{count:C.G,n:C.G}},
$S:271}
A.c5_.prototype={
$2$position$total(d,e){return"Reconstruction de l'index de recherche ("+B.y(d)+" sur "+B.y(e)+")"},
$C:"$2$position$total",
$R:0,
$D(){return{position:C.G,total:C.G}},
$S:272}
A.c50.prototype={
$1$version(d){return"Version "+B.y(d)},
$C:"$1$version",
$R:0,
$D(){return{version:C.G}},
$S:156}
A.c51.prototype={
$1$error(d){return"\xc9chec de l'effacement : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c52.prototype={
$1$name(d){return"Le fichier requis "+B.y(d)+" est introuvable."},
$C:"$1$name",
$R:0,
$D(){return{name:C.G}},
$S:153}
A.c53.prototype={
$1$error(d){return"Une erreur inconnue est survenue : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c54.prototype={
$1$time(d){return"Derni\xe8re synchronisation : "+B.y(d)},
$C:"$1$time",
$R:0,
$D(){return{time:C.G}},
$S:93}
A.c55.prototype={
$1$error(d){return"La derni\xe8re synchronisation a \xe9chou\xe9 : "+B.y(d)},
$C:"$1$error",
$R:0,
$D(){return{error:C.G}},
$S:29}
A.c56.prototype={
$1$n(d){var w,v
this.a.gke()
w=B.qK("fr")
v="Synchronis\xe9 \xb7 "+B.y(d)
return w.$3$one$other(d,v+" note en conflit",v+" notes en conflit")},
$C:"$1$n",
$R:0,
$D(){return{n:C.G}},
$S:167}
A.c57.prototype={
$1$n(d){var w,v
this.a.gke()
w=B.qK("fr")
v=B.y(d)
return w.$3$one$other(d,v+" note en conflit",v+" notes en conflit")},
$C:"$1$n",
$R:0,
$D(){return{n:C.G}},
$S:167};(function installTearOffs(){var w=a.installInstanceTearOff
w(A.aPo.prototype,"gbV",0,0,function(){return{query:C.G}},["$1$query"],["UH"],0,0,0)})();(function inheritance(){var w=a.mixin,v=a.inherit,u=a.inheritMany
v(A.aPp,B.ku)
v(A.ay1,A.aPp)
v(A.c29,B.axz)
v(A.c1M,B.axb)
v(A.c1U,B.axi)
v(A.c1x,B.awX)
v(A.c20,B.axq)
v(A.c2s,B.axQ)
v(A.c23,B.axt)
v(A.c2B,B.ay0)
v(A.c1F,B.ax4)
v(A.c1z,B.awZ)
v(A.c1J,B.ax8)
v(A.c2k,B.axJ)
v(A.c2o,B.axN)
v(A.c1p,B.awP)
v(A.c1C,B.ax1)
v(A.c1O,B.axd)
v(A.c1r,B.awQ)
v(A.c1B,B.ax0)
v(A.c2z,B.axZ)
v(A.c2i,B.axI)
v(A.c2b,B.axB)
v(A.c2h,B.axH)
v(A.c27,B.axx)
v(A.c2d,B.axC)
v(A.c1N,B.axc)
v(A.c1V,B.axk)
v(A.c1T,B.axj)
v(A.c1P,B.axe)
v(A.c1Q,B.axf)
v(A.c1w,B.awW)
v(A.c1v,B.awV)
v(A.c1y,B.awY)
v(A.c1X,B.axm)
v(A.c2v,B.axV)
v(A.c2w,B.axW)
v(A.c2p,B.axP)
v(A.c2r,B.axS)
v(A.c2u,B.axU)
v(A.c2t,B.axT)
v(A.c2x,B.axX)
v(A.c26,B.axw)
v(A.c21,B.axr)
v(A.c22,B.axs)
v(A.c24,B.axu)
v(A.c1H,B.ax6)
v(A.c1E,B.ax3)
v(A.c1D,B.ax2)
v(A.c1G,B.ax5)
v(A.c1A,B.ax_)
v(A.c1L,B.axa)
v(A.c1K,B.ax9)
v(A.c1I,B.ax7)
v(A.c2l,B.axL)
v(A.c2j,B.axK)
v(A.c2n,B.axO)
v(A.c2m,B.axM)
v(A.aPo,B.a39)
v(A.c1t,B.awT)
v(A.c1q,B.awR)
v(A.c1s,B.awS)
v(A.c1u,B.awU)
v(A.c2A,B.ay_)
v(A.c2y,B.axY)
v(A.c2a,B.axA)
v(A.c28,B.axy)
v(A.c2g,B.axG)
v(A.c2e,B.axE)
v(A.c2f,B.axF)
v(A.c2c,B.axD)
v(A.c1S,B.axh)
v(A.c1R,B.axg)
v(A.c1W,B.axl)
v(A.c1Y,B.axn)
v(A.c2q,B.axR)
v(A.c25,B.axv)
v(A.c1Z,B.axo)
v(A.c2_,B.axp)
u(B.vm,[A.c5f,A.c4A,A.c4B,A.c4C,A.c4N,A.c4Y,A.c58,A.c59,A.c5a,A.c5b,A.c5c,A.c5d,A.c4D,A.c4E,A.c4F,A.c4G,A.c4H,A.c4I,A.c4J,A.c4K,A.c4L,A.c4M,A.c4O,A.c4P,A.c4Q,A.c4R,A.c4S,A.c4T,A.c4U,A.c4V,A.c4W,A.c4X,A.c4Z,A.c5_,A.c50,A.c51,A.c52,A.c53,A.c54,A.c55,A.c56,A.c57])
w(A.aPp,B.oQ)})()
B.ctv(b.typeUniverse,JSON.parse('{"ay1":{"ku":[],"oQ":["m1","ku"]}}'))
var y={o:" ? Les Bibles d\xe9j\xe0 t\xe9l\xe9charg\xe9es restent sur votre appareil.",F:'" ? Cela supprimera tous ses livres et chapitres de votre appareil.',w:"\". Essayez d'autres termes de recherche ou filtres.",a:"Accordez l'autorisation requise dans Param\xe8tres.",M:"Affiche les notes de bas de page directement dans le texte au lieu d'utiliser des num\xe9ros en exposant.",O:"Appuyez sur l'ic\xf4ne de signet pendant votre lecture\npour ajouter votre premier signet",Z:"Arrive vers cette heure. Android peut la retarder pour \xe9conomiser la batterie.",X:"Assurez-vous d'avoir les derni\xe8res fonctionnalit\xe9s",G:"Aucune mise \xe0 jour disponible. Vous utilisez la derni\xe8re version.",R:"Aucune r\xe9f\xe9rence trouv\xe9e dans cette image",m:"Ce navigateur ne peut pas lancer l'application",n:"Cela supprimera toutes les Bibles t\xe9l\xe9charg\xe9es, les d\xe9p\xf4ts ajout\xe9s, la base de donn\xe9es SQLite et l'index de recherche. Cette action est irr\xe9versible.",t:"Certaines Bibles sont inaccessibles. V\xe9rifiez votre connexion internet, ou le serveur ne r\xe9pond peut-\xeatre pas.",i:"Certaines informations fournies sont invalides.",B:"Certains d\xe9p\xf4ts sont inaccessibles, leurs listes de Bibles ne sont peut-\xeatre pas \xe0 jour.",k:"Certains t\xe9l\xe9chargements ont \xe9t\xe9 annul\xe9s. Relancez-les, ou continuez sans eux.",_:"Certains t\xe9l\xe9chargements ont \xe9t\xe9 annul\xe9s. Relancez-les.",W:"Cette note a \xe9t\xe9 modifi\xe9e sur deux appareils. Choisissez celle \xe0 garder.",h:"Cette note sera supprim\xe9e d\xe9finitivement et ne pourra pas \xeatre r\xe9cup\xe9r\xe9e.",A:"Choisissez au moins une traduction pour commencer la lecture.",g:"Choisissez par o\xf9 vous souhaitez commencer votre lecture.",r:"Donn\xe9es de l'application effac\xe9es avec succ\xe8s.",H:"Espace disque insuffisant pour la mise \xe0 jour",J:"Exporter, importer et synchroniser avec Google Drive",q:"Google n'a pas donn\xe9 l'acc\xe8s \xe0 votre Drive. R\xe9essayez pour choisir votre compte.",C:"Google ne permet plus \xe0 l'application d'acc\xe9der \xe0 votre Drive.",D:"Il ne fournit pas le stockage isol\xe9 dont la Bible a besoin. Ouvrez cette page dans un Chrome, Edge, Firefox ou Safari r\xe9cent.",u:"Impossible de mettre \xe0 jour tous les d\xe9p\xf4ts. La liste enregistr\xe9e reste affich\xe9e.",N:"L'application est ouverte dans une autre fen\xeatre. Fermez-la, puis rechargez.",z:"L'application ne poss\xe8de pas les permissions requises.",L:"L'importation de votre sauvegarde a \xe9t\xe9 interrompue. Vos donn\xe9es n'ont pas encore \xe9t\xe9 import\xe9es.",b:"L'index de recherche n'a pas pu \xeatre reconstruit",K:"La cam\xe9ra est n\xe9cessaire pour scanner. Les images restent sur votre t\xe9l\xe9phone.",x:"La mise \xe0 jour est pr\xeate \xe0 \xeatre install\xe9e.",v:"La sauvegarde remplace vos signets, surlignages, notes, onglets et param\xe8tres actuels.",Q:"Le fichier t\xe9l\xe9charg\xe9 semble \xeatre corrompu.",p:"Le serveur a renvoy\xe9 une erreur inattendue (code: ",T:"Le serveur de mise \xe0 jour n'est pas disponible",d:"Le serveur est temporairement indisponible.",e:"Le t\xe9l\xe9chargement a \xe9chou\xe9. Veuillez v\xe9rifier votre connexion.",bk:"Le verset du jour sur votre \xe9cran d'accueil",Y:"Les notifications sont bloqu\xe9es. Autorisez-les dans les param\xe8tres du syst\xe8me.",y:"Les signets, surlignages et notes de la sauvegarde s'ajoutent aux v\xf4tres. Vos onglets et param\xe8tres restent. Une note modifi\xe9e des deux c\xf4t\xe9s est \xe0 vous de choisir.",a_:"Lib\xe9rez de l'espace dans votre compte Google, puis synchronisez \xe0 nouveau.",j:"Lib\xe9rez de l'espace de stockage et r\xe9essayez.",aV:"Marquer l'int\xe9gration comme incompl\xe8te et red\xe9marrer",bN:"Nous n'avons trouv\xe9 aucun verset correspondant \xe0 \"",d6:"Ouvrir le verset du jour dans un nouvel onglet ?",I:"Pas encore de verset du jour. T\xe9l\xe9chargez une Bible et actualisez la liste des Bibles.",bm:"Personnalisez votre exp\xe9rience de lecture.",ag:"Prenez en photo une r\xe9f\xe9rence, comme Jean 3:16",S:"Quand deux d\xe9p\xf4ts proposent la m\xeame Bible, celui du haut est utilis\xe9. Faites glisser pour changer l'ordre.",aN:"Quelque chose s'est mal pass\xe9, mais nous ne savons pas quoi.",cL:"Recherchez n'importe quel mot, phrase ou verset pour explorer les \xc9critures.",V:"Reconnectez Google Drive dans Param\xe8tres.",f:"Restaurer \xe0 partir d'une exportation pr\xe9c\xe9dente",E:"Revenez en arri\xe8re et t\xe9l\xe9chargez une version pour continuer.",cE:"Rien n'est encore enregistr\xe9 dans Google Drive.",bC:"Sauvegarde restaur\xe9e. Choisissez maintenant une Bible.",U:"Sauvegardez vos notes, signets et surlignages",aY:"Signets, notes et onglets sur tous vos appareils",ae:"Supprime toutes les Bibles t\xe9l\xe9charg\xe9es et les index de recherche",bd:"S\xe9lectionnez un verset pendant votre lecture\net appuyez sur Note pour \xe9crire la premi\xe8re",aP:"Toutes les bibles disponibles sont d\xe9j\xe0 t\xe9l\xe9charg\xe9es !",cx:"Un autre appareil est en train de synchroniser.",aH:"Une erreur est survenue lors de l'acc\xe8s \xe0 la base de donn\xe9es locale.",d9:"Une nouvelle version de l'application est pr\xeate.",l:"Une nouvelle version est disponible sur Google Play.",c5:"Utilisez le surligneur pendant votre lecture\npour marquer les versets qui vous parlent",cO:"Vos donn\xe9es seront import\xe9es une fois les t\xe9l\xe9chargements termin\xe9s.",cU:"Vos donn\xe9es vont dans un dossier cach\xe9 de l'application dans votre Drive.",c:"Vos notes, signets, surlignages et onglets pourraient \xeatre perdus. Enregistrez-en une copie avant de continuer.",aj:"Votre compagnon personnel pour l'\xe9tude et la croissance spirituelle. Commen\xe7ons par quelques r\xe9glages rapides.",s:"Votre compte Google n'a plus d'espace de stockage.",ak:"Votre lanceur ne peut pas l'ajouter d'ici : appuyez longuement sur l'\xe9cran d'accueil, puis Widgets \u203a Bible.",P:"Vous avez des modifications non enregistr\xe9es. \xcates-vous s\xfbr de vouloir quitter sans enregistrer ?",bh:"V\xe9rifiez votre connexion internet, ou le serveur ne r\xe9pond peut-\xeatre pas.",cn:"\xab Car nous sommes collaborateurs de Dieu. \xbb",bP:"\xcates-vous s\xfbr de vouloir fermer l'application ?",b_:"\xcates-vous s\xfbr de vouloir fermer l'onglet pour \""}
var x={h:B.ao("M<i>"),c:B.ao("xd<m1,ku>")}};
(a=>{a["aDA6HU877E4fQ4HXXiALK9k4vYM="]=a.current})($__dart_deferred_initializers__);