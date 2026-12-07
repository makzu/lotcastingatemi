# frozen_string_literal: true

# Stores traits for individual weapons.
# DEPRECATED ATTRIBUTES:
# sort_order, in favor of sorting via ranked_model
class Weapon < ApplicationRecord
  include Broadcastable
  include CharacterTrait
  include RankedModel

  ranks :sorting, with_same: :character_id

  has_many :poisons, as: :poisonable, dependent: :destroy

  normalizes :tags, with: method(:trim_array_attribute)

  before_validation :set_traits_for_bolt_attacks
  before_validation :set_traits_for_siege_weapons

  validates :overrides, json: { schema: Schemas::WEAPON_OVERRIDES }
  validates :weight, inclusion: { in: %w[ light medium heavy ] }
  validates :attr, inclusion: { in: Constants::ATTRIBUTES + ['essence'] }
  validates :damage_attr, inclusion: { in: Constants::ATTRIBUTES + ['essence'] }

  # Elemental Bolt stats are in WFHW, page 215
  # Crypt Bolt stats are in the Abyssals manuscript preview, page 290-291
  def set_traits_for_bolt_attacks
    return unless will_save_change_to_attribute? :tags

    unless (tags.include?('elemental bolt') && tags_was.exclude?('elemental bolt')) || (tags.include?('crypt bolt') && tags_was.exclude?('crypt bolt'))
      return
    end

    overrides['damage_attribute'] = { 'use' => 'essence' }
    self.is_artifact = true
    self.weight = 'light'
    if character.abil_archery > character.abil_thrown
      self.ability = 'archery'
    elsif character.abil_thrown >= character.abil_archery
      self.ability = 'thrown'
    end
  end

  def set_traits_for_siege_weapons
    return unless will_save_change_to_attribute? :tags
    return unless tags.any? { |tag| tag.start_with?('siege') } && tags_was.none? { |tag| tag.start_with?('siege') }

    self.weight = 'heavy'
    overrides['attack_attribute'] = if character.attr_intelligence >= character.attr_perception
                                      { 'use' => 'intelligence' }
                                    else
                                      { 'use' => 'perception' }

                                    end
    self.ability = 'war'
  end

  def entity_type
    'weapon'
  end
  alias entity_assoc entity_type
end
