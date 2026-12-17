import 'test-utils/legacy-env'
import React from 'react'
import styled from '@emotion/styled'
import renderer from 'react-test-renderer'
import { css, flush } from '@emotion/css'
import { serializeStyles } from '@emotion/serialize'

describe('label pattern', () => {
  afterEach(() => flush())

  test('input + label styled', () => {
    const Input = styled.input`
      & + label::after {
        color: pink;
        background: orange;
      }
    `

    const tree = renderer
      .create(
        <div>
          <Input />
          <label>Label</label>
        </div>
      )
      .toJSON()

    expect(tree).toMatchSnapshot()
  })

  test('custom property ending with "label" is not treated as a label', () => {
    const cls = css({
      '--custom-property-label': '#000000',
      color: 'var(--custom-property-label)'
    })
    expect(cls).not.toContain('#000000')

    expect(
      serializeStyles([`--custom-property-label: #000000; color: hotpink;`])
        .name
    ).toMatch(/^[a-z0-9]+$/)
  })

  test('label is still picked up next to a custom property ending with "label"', () => {
    expect(
      serializeStyles([
        `--custom-property-label: #000000; label: first;color: hotpink;label:second;`
      ]).name
    ).toMatch(/^[a-z0-9]+-first-second$/)
  })
})
