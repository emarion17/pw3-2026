package br.com.etechoracio.ingresso.converter;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

import java.time.Duration;

@Converter(autoApply = true)
public class DurationConverter implements AttributeConverter<Duration, Integer> {

    @Override
    public Integer convertToDatabaseColumn(Duration attribute) {
        return attribute == null ? null : (int) attribute.toMinutes();
    }

    @Override
    public Duration convertToEntityAttribute(Integer dbData) {
        return dbData == null ? null : Duration.ofMinutes(dbData);
    }

}
