/**
 * @copyright Copyright (c) 2023 Julien Veyssier <julien-nc@posteo.net>
 *
 * @author Julien Veyssier <julien-nc@posteo.net>
 *
 * @license AGPL-3.0-or-later
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as
 * published by the Free Software Foundation, either version 3 of the
 * License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program. If not, see <http://www.gnu.org/licenses/>.
 */

import { registerWidget, registerCustomPickerElement, NcCustomPickerRenderResult } from '@nextcloud/vue/components/NcRichText'
import { linkTo } from '@nextcloud/router'
import { getRequestToken } from '@nextcloud/auth'

import '@nextcloud/dialogs/style.css'

__webpack_nonce__ = btoa(getRequestToken()) // eslint-disable-line
__webpack_public_path__ = linkTo('sketch_picker', 'js/') // eslint-disable-line

registerCustomPickerElement('sketch_picker-draw', async (el, { providerId, accessible }) => {
	const { createApp } = await import('vue')
	const { default: SketchCustomPickerElement } = await import('./views/SketchCustomPickerElement.vue')

	const app = createApp(
		SketchCustomPickerElement,
		{
			providerId,
			accessible,
		},
	)
	app.mixin({ methods: { t, n } })
	app.mount(el)

	return new NcCustomPickerRenderResult(el, app)
}, (el, renderResult) => {
	renderResult.object.unmount()
}, 'large')

registerWidget('sketch_picker_sketch', async (el, { richObjectType, richObject, accessible }) => {
	const { createApp } = await import('vue')
	const { default: SketchReferenceWidget } = await import(/* webpackChunkName: "reference-sketch-lazy" */'./views/SketchReferenceWidget.vue')

	const app = createApp(
		SketchReferenceWidget,
		{
			richObjectType,
			richObject,
			accessible,
		},
	)
	app.mixin({ methods: { t, n } })
	app.mount(el)
}, () => {}, { hasInteractiveView: false })
