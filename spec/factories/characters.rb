# frozen_string_literal: true

FactoryBot.define do
  factory :character do
    name { 'King' }
    chronicle
    player
  end

  factory :second_character, class: 'Character' do
    name { 'Queen' }
    chronicle
    player
  end
end
