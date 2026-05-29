package com.mx.xia.util;

import java.io.Serializable;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.PropertySource;
import org.springframework.validation.annotation.Validated;

import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

/**
 * The Class UtilMsgLog.
 * 
 * @author BOsorio
 */
@PropertySource(value = "classpath:msg.properties")

/**
 * Gets the bad request.
 *
 * @return the bad request
 */
@Getter

/**
 * Sets the bad request.
 *
 * @param badRequest the new bad request
 */
@Setter

/**
 * To string.
 *
 * @return the java.lang. string
 */
@ToString
@Validated
@Configuration
public class UtilMsgLog implements Serializable {

	/** The Constant serialVersionUID. */
	private static final long serialVersionUID = 1L;

	@Value("${code.aspect.intercepted}")
	public String aspectIntercepted;

	@Value("${code.response.body}")
	public String responseBody;

	@Value("${code.target.class}")
	public String targetClass;

	@Value("${code.aspect.arguments}")
	public String arguments;

	@Value("${code.number.entering}")
	public String entering;

	@Value("${code.class.name}")
	public String className;

	@Value("${code.start.section}")
	public String startSection;

	@Value("${code.end.section}")
	public String endSection;

	@Value("${code.request.info}")
	public String reqInfo;

	@Value("${code.result.exception}")
	public String resultException;

	@Value("${code.method.type}")
	public String methodType;

	@Value("${code.header.name}")
	public String headerName;

	@Value("${code.header.value}")
	public String headerValue;

	@Value("${code.aspect.result}")
	public String aspectResult;

	@Value("${code.result.error}")
	public String aspectResultError;

	@Value("${code.error.intercepted}")
	public String aspectErrorIntercepted;

	@Value("${code.name.parameter}")
	public String nameParamVal;

	@Value("${code.result.parameter}")
	public String resultParamVal;

	@Value("${code.parameter.error}")
	public String paramError;

	@Value("${code.name.repeated}")
	public String paramRepeat;

	@Value("${code.parameter.value}")
	public String paramUpdate;
	
	@Value("${correct.update.parameter}")
	public String correctUpdate;
	
	@Value("${corect.value.update}")
	public String correctValue;
	
	
	
}
