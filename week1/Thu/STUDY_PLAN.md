# 쿠버네티스/도커 30일 완성 학습 계획

**학습 기간**: 2025-10-06 ~ 2025-11-05 (30일)
**일일 학습 시간**: 평일 2-3시간, 주말 4-5시간

---

## 📅 주차별 학습 계획

### **Week 1 (10/6 - 10/12): 환경 구성 및 기초 (ch2 완료)**

#### Day 1-2 (10/6-10/7) - Vagrant 기초
- [ ] **ch2/2.1.3**: Vagrant 설치 및 기본 사용법
  - VirtualBox, Vagrant 설치
  - 첫 VM 생성 및 접속
  - `vagrant up`, `vagrant ssh`, `vagrant halt` 명령어 학습
  - **예상 시간**: 2-3시간

#### Day 3 (10/8) - VM 자동 설정
- [ ] **ch2/2.2.1**: Vagrantfile 작성법
  - VM 네트워크, 메모리, CPU 설정
  - **예상 시간**: 2시간

#### Day 4 (10/9) - 프로비저닝
- [ ] **ch2/2.2.2**: Shell 프로비저닝
  - 패키지 자동 설치 스크립트 작성
  - **예상 시간**: 2시간

#### Day 5 (10/10) - 멀티 VM 환경
- [ ] **ch2/2.2.3**: 다중 VM 클러스터 구성
  - 3노드 클러스터 구축
  - 네트워크 통신 확인
  - **예상 시간**: 2-3시간

#### Day 6-7 (10/11-10/12 주말) - 터미널 도구 & ch2 복습
- [ ] **ch2/2.3.3**: SuperPutty/Tabby 설정
- [ ] ch2 전체 실습 재실행 및 문제 해결
- [ ] 학습 노트 정리
- **예상 시간**: 4-5시간

---

### **Week 2 (10/13 - 10/19): 쿠버네티스 기초 (ch3 Part 1)**

#### Day 8-9 (10/13-10/14) - 쿠버네티스 클러스터 구축
- [ ] **ch3/3.1.3**: K8s 클러스터 설치
  - Master 1대, Worker 3대 구성
  - kubeadm으로 클러스터 초기화
  - CNI(Calico) 설치
  - **예상 시간**: 3-4시간 (중요!)

#### Day 10 (10/15) - 구성 요소 검증
- [ ] **ch3/3.1.6**: 클러스터 동작 확인
  - `kubectl get nodes`, `kubectl cluster-info`
  - 각 컴포넌트 상태 확인
  - **예상 시간**: 2시간

#### Day 11 (10/16) - Pod 기초
- [ ] **ch3/3.2.4**: YAML로 오브젝트 생성
  - Pod, Deployment 생성
  - `kubectl apply`, `kubectl get`, `kubectl describe`
  - **예상 시간**: 2-3시간

#### Day 12 (10/17) - 리소스 관리
- [ ] **ch3/3.2.8**: 노드 자원 보호
  - Resource Limits, Requests 설정
  - Taints & Tolerations
  - **예상 시간**: 2시간

#### Day 13 (10/18) - 업데이트 & 복구
- [ ] **ch3/3.2.10**: 롤링 업데이트
  - Deployment 업데이트
  - Rollback 실습
  - **예상 시간**: 2시간

#### Day 14 (10/19 주말) - 복습 및 트러블슈팅
- [ ] ch3 Part 1 전체 복습
- [ ] docs 폴더의 트러블슈팅 가이드 읽기
- **예상 시간**: 4시간

---

### **Week 3 (10/20 - 10/26): 쿠버네티스 심화 (ch3 Part 2)**

#### Day 15 (10/20) - 서비스 네트워킹
- [ ] **ch3/3.3.1**: NodePort Service
  - ClusterIP, NodePort 차이 이해
  - 외부 접속 실습
  - **예상 시간**: 2시간

#### Day 16 (10/21) - Ingress
- [ ] **ch3/3.3.2**: Ingress Controller
  - Nginx Ingress 설치
  - HTTP 라우팅 규칙 설정
  - **예상 시간**: 2-3시간

#### Day 17 (10/22) - LoadBalancer
- [ ] **ch3/3.3.4**: MetalLB 설치
  - 온프레미스 LB 구성
  - IP Pool 설정
  - **예상 시간**: 2-3시간

#### Day 18 (10/23) - 오토스케일링
- [ ] **ch3/3.3.5**: HPA (Horizontal Pod Autoscaler)
  - Metrics Server 설치
  - CPU 기반 자동 확장
  - **예상 시간**: 2시간

#### Day 19 (10/24) - 고급 오브젝트 (1)
- [ ] **ch3/3.4.1**: DaemonSet
- [ ] **ch3/3.4.2**: ConfigMap & Secret
  - **예상 시간**: 2-3시간

#### Day 20-21 (10/25-10/26 주말) - 고급 오브젝트 (2) & 복습
- [ ] **ch3/3.4.3**: PV/PVC (영구 볼륨)
- [ ] **ch3/3.4.4**: StatefulSet
- [ ] ch3 전체 복습 및 실습 재실행
- **예상 시간**: 5-6시간

---

### **Week 4 (10/27 - 11/2): Docker + CI/CD (ch4, ch5)**

#### Day 22 (10/27) - Docker 최적화
- [ ] **ch4/4.2.3**: 컨테이너 용량 줄이기
- [ ] **ch4/4.3.1**: 기본 이미지 빌드
  - **예상 시간**: 2시간

#### Day 23 (10/28) - 멀티스테이지 빌드
- [ ] **ch4/4.3.2**: 컨테이너 용량 최적화
- [ ] **ch4/4.3.3**: DinD (Docker in Docker)
  - **예상 시간**: 2-3시간

#### Day 24 (10/29) - Docker Registry
- [ ] **ch4/4.3.4**: 최적화 빌드
- [ ] **ch4/4.4.2**: 프라이빗 레지스트리 구축
- [ ] **ch4/4.4.3**: 커스텀 이미지 배포
  - **예상 시간**: 2-3시간

#### Day 25 (10/30) - Jenkins 설치
- [ ] **ch5/5.2.2-5.2.3**: Kustomize vs Helm 비교
- [ ] **ch5/5.3.1**: Helm으로 Jenkins 설치
  - PV 설정
  - Jenkins 초기 설정
  - **예상 시간**: 2-3시간

#### Day 26 (10/31) - CI/CD 파이프라인
- [ ] **ch5/5.4.1**: Freestyle 프로젝트
  - Git 연동
  - 빌드 파이프라인 구성
  - **예상 시간**: 2-3시간

#### Day 27-28 (11/1-11/2 주말) - GitOps
- [ ] **ch5/5.5.1**: 선언적 배포
- [ ] **ch5/5.5.2**: Slack 알림 연동
- [ ] **ch5/5.5.3**: 배포 비교
- [ ] ch4, ch5 복습
- **예상 시간**: 5-6시간

---

### **Week 5 (11/3 - 11/5): 모니터링 & 마무리 (ch6, 부록)**

#### Day 29 (11/3) - Prometheus
- [ ] **ch6/6.2.1**: Prometheus 설치
- [ ] **ch6/6.2.3**: Service Discovery
  - 메트릭 수집 확인
  - PromQL 기초
  - **예상 시간**: 2-3시간

#### Day 30 (11/4) - Grafana & AlertManager
- [ ] **ch6/6.4.1**: Grafana 대시보드
  - 데이터 소스 연결
  - 대시보드 구성
- [ ] **ch6/6.5.1**: AlertManager 설정
  - 알람 규칙 작성
  - **예상 시간**: 3-4시간

#### Day 31 (11/5) - 종합 복습 & 부록
- [ ] **app/A**: kubectl 편의 도구
- [ ] **app/B**: Kubernetes Dashboard
- [ ] 전체 실습 환경 재구축 테스트
- [ ] 학습 내용 총정리
- **예상 시간**: 4-5시간

---

## 📊 학습 체크리스트

### 핵심 개념 이해도 자가진단
- [ ] Vagrant로 VM 환경을 자유롭게 구성할 수 있다
- [ ] kubectl 기본 명령어를 암기하고 있다
- [ ] Pod, Deployment, Service의 차이를 설명할 수 있다
- [ ] Ingress와 LoadBalancer의 역할을 이해한다
- [ ] PV/PVC의 필요성을 설명할 수 있다
- [ ] Docker 멀티스테이지 빌드를 작성할 수 있다
- [ ] Jenkins 파이프라인을 구성할 수 있다
- [ ] Prometheus/Grafana로 클러스터를 모니터링할 수 있다

---

## 🎯 주차별 학습 목표

| 주차 | 목표 | 완료 체크 |
|------|------|-----------|
| Week 1 | Vagrant로 VM 자유롭게 다루기 | [ ] |
| Week 2 | K8s 클러스터 구축 및 기본 오브젝트 이해 | [ ] |
| Week 3 | K8s 네트워킹 및 고급 오브젝트 마스터 | [ ] |
| Week 4 | Docker 최적화 & Jenkins CI/CD 구축 | [ ] |
| Week 5 | 모니터링 시스템 구축 & 전체 복습 | [ ] |

---

## 💡 학습 팁

### 실습 우선 원칙
- 이론 20% : 실습 80% 비율 유지
- 모든 명령어를 직접 타이핑하며 실행
- 에러가 발생하면 직접 해결 시도 후 문서 참고

### 환경 관리
- ch3 클러스터는 ch5, ch6에서 재사용하므로 유지
- Vagrant snapshot으로 주요 시점 백업
  ```bash
  vagrant snapshot save <vm-name> <snapshot-name>
  vagrant snapshot restore <vm-name> <snapshot-name>
  ```

### 학습 노트 작성
- 매일 학습한 명령어와 개념을 정리
- 에러 발생 시 원인과 해결 방법 기록
- 중요 YAML 파일은 주석과 함께 저장

### 주말 활용
- 평일에 이해 못한 부분 재학습
- docs 폴더의 확장 자료 읽기
- 전체 실습 환경 재구축으로 복습

### 커뮤니티 활용
- GitHub Issues에서 다른 학습자 질문 확인
- 막히는 부분은 공식 문서 참고

---

## 📚 참고 자료

### 공식 문서
- [Kubernetes 공식 문서](https://kubernetes.io/ko/docs/)
- [Docker 공식 문서](https://docs.docker.com/)
- [Vagrant 공식 문서](https://www.vagrantup.com/docs)

### 저장소 리소스
- `docs/` 폴더의 트러블슈팅 가이드
- `docs/` 폴더의 확장 학습 자료

---

## 🚨 주의사항

1. **ch3의 클러스터는 절대 삭제하지 말 것**
   - ch5, ch6에서 계속 사용
   - 백업은 필수

2. **리소스 부족 시**
   - Worker 노드를 3개→2개로 조정 가능
   - VM 메모리 조정 (최소 16GB RAM 권장)

3. **시간이 부족할 경우 우선순위**
   - 필수: ch2, ch3
   - 중요: ch4, ch5
   - 선택: ch6, 부록

4. **에러 발생 시**
   - `docs/troubleshooting-kubernetes.ko_kr_v2.pdf` 참고
   - `kubectl describe`, `kubectl logs` 활용

---

**학습 시작일**: 2025-10-06
**목표 완료일**: 2025-11-05
**총 학습 시간**: 약 70-80시간
