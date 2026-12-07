# frozen_string_literal: true

FactoryBot.define do
  factory :liminal_character, parent: :character, class: 'LiminalCharacter' do
    type { 'LiminalCharacter' }
    caste { 'blood' }
  end
end
