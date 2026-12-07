# frozen_string_literal: true

require 'rails_helper'

RSpec.describe LiminalCharacter do
  let(:character) { create(:liminal_character) }

  describe 'mote pool' do
    it 'starts with the right number of motes' do
      expect(character.motes_personal_total).to eq 13
      expect(character.motes_peripheral_total).to eq 27
    end

    it 'updates as essence changes' do
      character.update(essence: 5)
      expect(character.motes_personal_total).to eq 25
      expect(character.motes_peripheral_total).to eq 43

      character.update(essence: 10)
      expect(character.motes_personal_total).to eq 40
      expect(character.motes_peripheral_total).to eq 63
    end
  end

  describe 'caste and favored attributes' do
    it 'changes caste and favored attributes appropriately on aspect change' do
      character.update(caste: 'marrow', favored_attributes: %w[ strength ])
      expect(character.caste_attributes).to eq %w[ intelligence manipulation wits ]

      character.update(caste: 'soil')
      expect(character.caste).to eq 'soil'
      expect(character.caste_attributes).to eq %w[ intelligence perception strength ]
      expect(character.favored_attributes).to eq []
    end
  end

  it_behaves_like 'convertable_character', :liminal_character
end
