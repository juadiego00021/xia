package com.mx.xia.aspect;

import java.util.Arrays;
import java.util.Date;
import java.util.Enumeration;

import javax.servlet.http.HttpServletRequest;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.AfterThrowing;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.annotation.Pointcut;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import com.mx.xia.util.UtilMsgLog;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Aspect
@Order(1)
@Component("logControllerAspect")
public class TransacLoggerAspect {

//	@Autowired
//	TransactionUtils utils;
	
	@Autowired
	private UtilMsgLog utilLog;

	/**
	 * Rest controllers.
	 */
	@Pointcut("within(com.mx.xia.service.impl.*)")
	public void restControllers() {
		/**
		 * Rest controllers.
		 */
	}

	@Pointcut("execution(* *.*(..))")
	protected void allMethod() {
		/**
		 * allMethod.
		 */
	}

	/**
	 * Around method.
	 *
	 * 
	 * @return the object
	 * @throws Throwable the throwable
	 */
	@Around("restControllers() && allMethod() && args(..,request)")
	public Object aroundMethod(ProceedingJoinPoint joinPoint, HttpServletRequest request) throws Throwable {
		long start = System.currentTimeMillis();
		try {
			String className = joinPoint.getSignature().getDeclaringTypeName();
			String methodName = joinPoint.getSignature().getName();
			Object result = joinPoint.proceed();
	     
			log.info(utilLog.getAspectIntercepted());
			log.info(utilLog.getEntering() + joinPoint.getSignature().getName());
			log.info(utilLog.getClassName() + joinPoint.getSignature().getDeclaringTypeName());
			log.info(utilLog.getArguments() + Arrays.toString(joinPoint.getArgs()));
			log.info(utilLog.getTargetClass() + joinPoint.getTarget().getClass().getName());
			long elapsedTime = System.currentTimeMillis() - start;
			log.info("Method " + className + "." + methodName + " ()" + " execution time : " + elapsedTime + " ms");

			if (null != request) {
				log.info(utilLog.getStartSection());
				log.info(utilLog.getMethodType() + request.getMethod());
				Enumeration<String> headerNames = request.getHeaderNames();
				while (headerNames.hasMoreElements()) {
					String headerName = headerNames.nextElement();
					String headerValue = request.getHeader(headerName);
					log.info(utilLog.getHeaderName() + headerName + utilLog.getHeaderValue() + headerValue);
				}
				log.info(utilLog.getReqInfo() + request.getServletPath());
				log.info(utilLog.getEndSection());

				if (null != result)
					log.info(utilLog.getResponseBody() + joinPoint.getSignature().getName() + utilLog.getAspectResult()
							+ result.getClass().getName() + " -->\t" + result.getClass().toString());
			}
			return result;
		} catch (Exception e) {
			log.error(utilLog.getAspectErrorIntercepted());
			log.error(new Date() + utilLog.getAspectResultError() + request.getRequestURI() + "\n");
			log.error(utilLog.getResultException());
			throw e;
		}
	}

	@AfterThrowing(pointcut = "restControllers() && allMethod()", throwing = "exception")
	public void logAfterThrowing(JoinPoint joinPoint, Throwable exception) {
		log.error("An exception has been thrown in " + joinPoint.getSignature().getName() + " ()");
		log.error("Cause : " + exception.getMessage());
	}

}
