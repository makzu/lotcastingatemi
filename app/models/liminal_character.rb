# frozen_string_literal: true

# Traits and validations specific to Liminal Exalted
class LiminalCharacter < Character
  include AttributeExalt

  attribute :motes_personal_total,     :integer, default: 13
  attribute :motes_personal_current,   :integer, default: 13
  attribute :motes_peripheral_total,   :integer, default: 27
  attribute :motes_peripheral_current, :integer, default: 27
  attribute :exalt_type,               :string,  default: 'Liminal'
  attribute :active_loadout,           :string,  default: 'default'

  LIMINAL_CASTES = %w[blood breath flesh marrow soil].freeze
  CASTE_ATTRIBUTES = {
    blood:  %w[appearance manipulation stamina],
    breath: %w[dexterity perception wits],
    flesh:  %w[charisma stamina strength],
    marrow: %w[intelligence manipulation wits],
    soil:   %w[intelligence perception strength]
  }.freeze

  before_validation :set_mote_pool_totals
  before_validation :set_defaults
  before_validation :set_caste_attributes_on_caste_change

  validates :caste, inclusion: { in: LIMINAL_CASTES }, unless: :caste_is_blank?
  validate  :caste_attributes_are_valid, unless: :caste_is_blank?
  validates :favored_attributes, length: { maximum: 1 }

  def self.from_character!(character)
    new_cha = character.becomes(LiminalCharacter)
    new_cha.type = 'LiminalCharacter'
    new_cha.caste_abilities = new_cha.favored_abilities = []
    new_cha.caste = (new_cha.caste || '').downcase
    new_cha.caste = '' unless LIMINAL_CASTES.include? new_cha.caste
    new_cha.caste_attributes = new_cha.caste_attributes & (CASTE_ATTRIBUTES[new_cha.caste.to_sym] || [])
    new_cha.limit = 0 if new_cha.limit.blank?
    new_cha.active_loadout = 'default'

    new_cha.save!
    (new_cha.ability_charms + new_cha.essence_charms).each do |charm|
      AttributeCharm.from_charm!(charm)
    end
    new_cha
  end

  private

  def set_mote_pool_totals
    return unless will_save_change_to_attribute?(:essence) || will_save_change_to_attribute?(:type)

    self.motes_personal_total = (essence * 3) + 10
    self.motes_peripheral_total = (essence * 4) + 23
    if type_was == 'Character'
      self.motes_personal_current   = motes_personal_available
      self.motes_peripheral_current = motes_peripheral_available
    else
      self.motes_personal_current   = [motes_personal_available,   motes_personal_current].min
      self.motes_peripheral_current = [motes_peripheral_available, motes_peripheral_current].min
    end
  end

  def set_caste_attributes_on_caste_change
    return unless will_save_change_to_attribute?(:caste)

    self.caste_attributes = (CASTE_ATTRIBUTES[caste.to_sym] || [])
    self.favored_attributes = favored_attributes - (CASTE_ATTRIBUTES[caste.to_sym] || [])
  end

  def set_defaults
    self.exalt_type = 'Liminal'
    self.aspect = true
    self.aura = ''
    self.excellency = ''
    self.excellency_stunt = ''
    self.excellencies_for = []
    self.caste_abilities = []
    self.favored_abilities = []
    self.caste_attributes = (CASTE_ATTRIBUTES[caste.to_sym] || [])
  end

  def caste_attributes_are_valid
    caste_attributes.each do |a|
      unless (CASTE_ATTRIBUTES[caste.to_sym] || []).include? a
        errors.add(:caste_attributes,
                   "#{a} is not a valid caste attribute for #{caste}s")
      end
    end
  end

  def allowed_caste_attributes
    caste.blank? ? [] : CASTE_ATTRIBUTES[caste.to_sym]
  end
end
