( function ( $, undefined ) {
	var Field = acf.Field.extend( {
		type: 'checkbox',

		events: {
			'change input': 'onChange',
			'click .acf-add-checkbox': 'onClickAdd',
			'click .acf-checkbox-toggle': 'onClickToggle',
			'click .acf-checkbox-custom': 'onClickCustom',
			'keydown input[type="checkbox"]': 'onKeyDownInput',
		},

		$control: function () {
			return this.$( '.acf-checkbox-list' );
		},

		$toggle: function () {
			return this.$( '.acf-checkbox-toggle' );
		},

		$input: function () {
			return this.$( 'input[type="hidden"]' );
		},

		$inputs: function () {
			return this.$( 'input[type="checkbox"]' ).not(
				'.acf-checkbox-toggle'
			);
		},

		setValue: function ( val ) {
			// Normalize to array.
			if ( ! Array.isArray( val ) ) {
				val = val ? [ val ] : [];
			}

			// Input values are strings, so compare as strings: a stored 1 should check the "1" choice.
			val = val.map( String );

			// Regular choices. Custom rows are handled below: their checkbox's value is "on", not the
			// custom value, so matching it against val would get them wrong.
			const matched = [];
			this.$inputs()
				.not( '.acf-checkbox-custom' )
				.each( function () {
					const $input = $( this );
					const checked = val.includes( $input.val() );
					$input.prop( 'checked', checked );
					if ( checked ) {
						matched.push( $input.val() );
						$input.parent( 'label' ).addClass( 'selected' );
					} else {
						$input.parent( 'label' ).removeClass( 'selected' );
					}
				} );

			// Custom values. Like the PHP render, each value that matches no choice gets a checked custom
			// row: reuse a row that already holds it, and add a row for each new one. Rows whose value
			// is gone are switched off. Empty rows are left alone: the user may be about to type in one.
			const $addRow = this.$( '.acf-add-checkbox' ).parent( 'li' );
			if ( $addRow.length ) {
				const remaining = val.filter( ( value ) => ! matched.includes( value ) );

				this.$( '.acf-checkbox-custom' ).each( ( index, checkbox ) => {
					const $checkbox = $( checkbox );
					const text = $checkbox.next( 'input[type="text"]' ).val();
					const position = remaining.indexOf( text );

					if ( position !== -1 ) {
						remaining.splice( position, 1 );
						this.setCustomRowChecked( $checkbox, true );
					} else if ( text !== '' ) {
						this.setCustomRowChecked( $checkbox, false );
					}
				} );

				// New rows take the field's disabled locks (e.g. from conditional logic), like its other
				// inputs, so they stay disabled until every rule hiding the field is lifted.
				const locks = acf.getLocks( this.$input(), 'disabled' );

				remaining.forEach( ( value ) => {
					const $row = this.$customRow( value );
					locks.forEach( ( key ) => acf.disable( $row.find( 'input[type="text"]' ), key ) );
					$addRow.before( $row );
				} );
			}

			// Update toggle state.
			const $toggle = this.$toggle();
			if ( $toggle.length ) {
				const allChecked = this.$inputs().not( ':checked' ).length === 0;
				$toggle.prop( 'checked', allChecked );
			}
		},

		getValue: function () {
			var val = [];
			// The "Toggle All" and custom row checkboxes have no value of their own (they'd read "on").
			// A checked custom row holds its value in the text input beside its checkbox.
			this.$(
				':checked:not(.acf-checkbox-toggle):not(.acf-checkbox-custom), .acf-checkbox-custom:checked + input[type="text"]'
			).each( function () {
				val.push( $( this ).val() );
			} );
			return val.length ? val : false;
		},

		onChange: function ( e, $el ) {
			// Vars.
			var checked = $el.prop( 'checked' );
			var $label = $el.parent( 'label' );
			var $toggle = this.$toggle();

			// Add or remove "selected" class.
			if ( checked ) {
				$label.addClass( 'selected' );
			} else {
				$label.removeClass( 'selected' );
			}

			// Update toggle state if all inputs are checked.
			if ( $toggle.length ) {
				var $inputs = this.$inputs();

				// all checked
				if ( $inputs.not( ':checked' ).length == 0 ) {
					$toggle.prop( 'checked', true );
				} else {
					$toggle.prop( 'checked', false );
				}
			}
		},

		/**
		 * Builds a custom value row: a checked checkbox and an enabled text input holding the value.
		 *
		 * @param {string} value The custom value.
		 * @return {jQuery} The row's <li>.
		 */
		$customRow: function ( value ) {
			const $row = $(
				'<li><input class="acf-checkbox-custom" type="checkbox" checked="checked" /><input type="text" name="' +
					acf.strEscape( this.getInputName() ) +
					'[]" /></li>'
			);
			$row.find( 'input[type="text"]' ).val( value );
			return $row;
		},

		onClickAdd: function ( e, $el ) {
			$el.parent( 'li' ).before( this.$customRow( '' ) );
			$el.parent( 'li' )
				.parent()
				.find( 'input[type="text"]' )
				.last()
				.trigger( 'focus' );
		},

		onClickToggle: function ( e, $el ) {
			// Determine intent: if any are unchecked, select all; otherwise, deselect all.
			const $inputs = this.$inputs();
			const shouldCheckAll = $inputs.not( ':checked' ).length > 0;

			$inputs.each( function () {
				var $input = $( this );
				$input.prop( 'checked', shouldCheckAll ).trigger( 'change' );
			} );

			// Keep master toggle in sync.
			$el.prop( 'checked', shouldCheckAll );
		},

		onClickCustom: function ( e, $el ) {
			this.setCustomRowChecked( $el, $el.prop( 'checked' ) );
		},

		/**
		 * Switches a custom value row on or off. Its text input is only submitted while the row is
		 * on, and an empty row is removed when switched off.
		 *
		 * @param {jQuery}  $checkbox The row's .acf-checkbox-custom checkbox.
		 * @param {boolean} checked   Whether the row is on.
		 */
		setCustomRowChecked: function ( $checkbox, checked ) {
			const $text = $checkbox.next( 'input[type="text"]' );

			$checkbox.prop( 'checked', checked );

			// Lock-aware, so the text stays disabled while conditional logic hides the field.
			if ( checked ) {
				acf.enable( $text, 'checkbox-custom' );
			} else {
				acf.disable( $text, 'checkbox-custom' );
			}

			if ( ! checked && $text.val() === '' ) {
				$checkbox.parent( 'li' ).remove();
			}
		},

		onKeyDownInput: function ( e, $el ) {
			const key = e.which;
			if ( key === 13 ) {
				// Enter should toggle like Space for accessibility
				e.preventDefault();
				$el.prop( 'checked', !$el.prop( 'checked' ) ).trigger( 'change' );
				// If this is the master toggle-all, mirror click behavior to toggle all items
				if ( $el.is( '.acf-checkbox-toggle' ) ) {
					this.onClickToggle( e, $el );
				}
			}
		},
	} );

	acf.registerFieldType( Field );
} )( jQuery );
