# frozen_string_literal: true

# Ensures array attributes like Specialty have unique ids
module ArrayAttributeNormalizer
  def self.call(value)
    value.map { |v| v.deep_stringify_keys.reverse_merge('id' => Nanoid.generate(size: 5)) }
  end
end
