import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import App from '../App.vue'

describe('BRK App Navigation', () => {
  
  it('renders the 3x3 grid by default', () => {
    const wrapper = mount(App)
    // Check if the grid exists and the details page does not
    expect(wrapper.find('.app-grid').exists()).toBe(true)
    expect(wrapper.find('.app-details-page').exists()).toBe(false)
  })

  it('swaps to the details page when an app icon is clicked', async () => {
    const wrapper = mount(App)
    
    // Find all app cards and click the first one (Instagram, ID: 0)
    const firstCard = wrapper.findAll('.app-card')[0]
    await firstCard.trigger('click')

    // THE HCI FIX: Check if the grid is GONE and details are VISIBLE
    expect(wrapper.find('.app-grid').exists()).toBe(false)
    expect(wrapper.find('.app-details-page').exists()).toBe(true)
    
    // Verify the correct app name is displayed
    expect(wrapper.text()).toContain('Configuring Instagram')
  })

  it('returns to the grid when the back button is clicked', async () => {
    const wrapper = mount(App)
    
    // 1. Go to details
    await wrapper.find('.app-card').trigger('click')
    
    // 2. Click the back button
    await wrapper.find('button').trigger('click')

    // 3. Assert we are back at the start
    expect(wrapper.find('.app-grid').exists()).toBe(true)
  })
})