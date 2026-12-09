( function ( $, undefined ) {
	var Field = acf.Field.extend( {
		type: 'wysiwyg',

		wait: 'load',

		events: {
			'mousedown .acf-editor-wrap.delay': 'onMousedown',
			unmountField: 'disableEditor',
			remountField: 'enableEditor',
			removeField: 'disableEditor',
		},

		$control: function () {
			return this.$( '.acf-editor-wrap' );
		},

		$input: function () {
			return this.$( 'textarea' );
		},

		setValue: function ( val ) {
			// Update the textarea.
			acf.val( this.$input(), val );

			// Update TinyMCE if in visual mode.
			if ( this.getMode() === 'visual' ) {
				const id = this.get( 'id' );
				const editor = window.tinymce && tinymce.get( id );
				if ( editor && ! editor.isHidden() ) {
					editor.setContent( val || '' );
				}
			}
		},

		getMode: function () {
			return this.$control().hasClass( 'tmce-active' )
				? 'visual'
				: 'text';
		},

		initialize: function () {
			// initializeEditor if no delay
			if ( ! this.$control().hasClass( 'delay' ) ) {
				this.initializeEditor();
			}
		},

		initializeEditor: function () {
			// vars
			var $wrap = this.$control();
			var $textarea = this.$input();
			var args = {
				tinymce: true,
				quicktags: true,
				toolbar: this.get( 'toolbar' ),
				mode: this.getMode(),
				field: this,
			};

			// generate new id
			var oldId = $textarea.attr( 'id' );
			var newId = acf.uniqueId( 'acf-editor-' );

			// The destructive rename below find-and-replaces oldId in the wrapper's HTML and re-parses it, so oldId
			// must not be able to change the markup. ACF's own IDs are word characters and hyphens; anything else
			// isn't ACF markup.
			if ( ! /^[\w-]+$/.test( oldId || '' ) ) {
				return;
			}

			// Backup textarea data.
			var inputData = $textarea.data();
			var inputVal = $textarea.val();

			// rename
			acf.rename( {
				target: $wrap,
				search: oldId,
				replace: newId,
				destructive: true,
			} );

			// update id
			this.set( 'id', newId, true );

			// apply data to new textarea (acf.rename creates a new textarea element due to destructive mode)
			// fixes bug where conditional logic "disabled" is lost during "screen_check"
			this.$input().data( inputData ).val( inputVal );

			// initialize (the editor rebuilds itself if the block editor moves its meta box, see acf.tinymce.rebuildIfDetached)
			acf.tinymce.initialize( newId, args );
		},

		onMousedown: function ( e ) {
			// prevent default
			e.preventDefault();

			// remove delay class
			var $wrap = this.$control();
			$wrap.removeClass( 'delay' );
			$wrap.find( '.acf-editor-toolbar' ).remove();

			// initialize
			this.initializeEditor();
		},

		enableEditor: function () {
			if ( this.getMode() == 'visual' ) {
				acf.tinymce.enable( this.get( 'id' ) );
			}
		},

		disableEditor: function () {
			acf.tinymce.destroy( this.get( 'id' ) );
		},
	} );

	acf.registerFieldType( Field );
} )( jQuery );
